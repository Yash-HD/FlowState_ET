"""
FLEET — Fleet Intelligence Agent
Detects failure patterns across the fleet, groups by region/model/batch, and generates insights.
"""

import os
from datetime import datetime
from typing import Optional
from collections import defaultdict


def detect_patterns(vehicles: list) -> dict:
    """Scan all vehicles for failure pattern clusters."""
    # Group by region
    region_issues = defaultdict(lambda: {"vehicles": [], "issues": [], "health_scores": []})
    # Group by model
    model_issues = defaultdict(lambda: {"vehicles": [], "issues": [], "health_scores": []})
    # DTC clustering
    dtc_clusters = defaultdict(list)

    for v in vehicles:
        region = v.get("region", "Unknown")
        model = v.get("model", "Unknown")
        health = v.get("health_score", 100)
        telemetry = v.get("telemetry", {})

        region_issues[region]["health_scores"].append(health)
        model_issues[model]["health_scores"].append(health)

        issues_found = []
        if telemetry.get("brake_wear_pct", 100) < 40:
            issues_found.append("brake_wear")
        if telemetry.get("oil_life_pct", 100) < 40:
            issues_found.append("oil_degradation")
        if telemetry.get("battery_voltage", 12.6) < 12.0:
            issues_found.append("battery_weak")
        if telemetry.get("engine_temp_c", 90) > 100:
            issues_found.append("overheating")
        if telemetry.get("coolant_level_pct", 100) < 60:
            issues_found.append("coolant_low")

        for code in v.get("dtc_codes", []):
            dtc_clusters[code].append({"vin": v["vin"], "model": model, "region": region})

        if issues_found:
            region_issues[region]["vehicles"].append(v["vin"])
            region_issues[region]["issues"].extend(issues_found)
            model_issues[model]["vehicles"].append(v["vin"])
            model_issues[model]["issues"].extend(issues_found)

    # Compute regional health averages
    region_summary = {}
    for region, data in region_issues.items():
        scores = data["health_scores"]
        avg = sum(scores) / len(scores) if scores else 100
        issue_counts = defaultdict(int)
        for issue in data["issues"]:
            issue_counts[issue] += 1

        region_summary[region] = {
            "avg_health": round(avg, 1),
            "vehicle_count": len(scores),
            "affected_vehicles": len(data["vehicles"]),
            "top_issues": dict(sorted(issue_counts.items(), key=lambda x: -x[1])[:3])
        }

    # Detect clusters (3+ vehicles with same issue in same region/model)
    clusters = []
    for region, data in region_issues.items():
        issue_counts = defaultdict(int)
        for issue in data["issues"]:
            issue_counts[issue] += 1
        for issue, count in issue_counts.items():
            if count >= 2:  # Threshold for cluster detection
                clusters.append({
                    "type": "regional_cluster",
                    "region": region,
                    "issue": issue,
                    "affected_count": count,
                    "severity": "CRITICAL" if count >= 3 else "HIGH",
                    "recommendation": f"Investigate {issue.replace('_', ' ')} pattern in {region} region — {count} vehicles affected"
                })

    # DTC code clusters
    for code, vehicles_with_code in dtc_clusters.items():
        if len(vehicles_with_code) >= 2:
            clusters.append({
                "type": "dtc_cluster",
                "code": code,
                "affected_vehicles": [v["vin"] for v in vehicles_with_code],
                "affected_count": len(vehicles_with_code),
                "regions": list(set(v["region"] for v in vehicles_with_code)),
                "severity": "HIGH",
                "recommendation": f"DTC {code} appearing across {len(vehicles_with_code)} vehicles — investigate potential batch/supplier issue"
            })

    return {
        "agent": "FLEET",
        "action": "pattern_detection",
        "region_summary": region_summary,
        "clusters": sorted(clusters, key=lambda x: -x["affected_count"]),
        "total_vehicles": len(vehicles),
        "timestamp": datetime.utcnow().isoformat() + "Z"
    }


async def generate_insights(vehicles: list) -> dict:
    """Generate local Ollama-powered fleet insights, with fallback."""
    patterns = detect_patterns(vehicles)

    try:
        from langchain_ollama import ChatOllama
        from langchain_core.messages import HumanMessage

        llm = ChatOllama(
            model="llama3:8b",
            temperature=0.3,
            format="json",
        )

        prompt = f"""You are FLEET, a fleet intelligence AI. Analyze these patterns and provide 3 concise, actionable insights.
        
Fleet Data:
- Total vehicles: {patterns['total_vehicles']}
- Regional health: {patterns['region_summary']}
- Detected clusters: {patterns['clusters']}

Format as a JSON array of 3 objects: [{{"insight": "...", "priority": "HIGH/MEDIUM/LOW", "action": "..."}}]"""

        response = await llm.ainvoke([HumanMessage(content=prompt)])
        text = response.content.strip()

        import json
        if "```json" in text:
            text = text.split("```json")[1].split("```")[0].strip()
        elif "```" in text:
            text = text.split("```")[1].split("```")[0].strip()

        patterns["insights"] = json.loads(text)
        patterns["powered_by"] = "ollama"
    except Exception as e:
        print(f"[FLEET] LLM insights failed: {e}")
        patterns["insights"] = _fallback_insights(patterns)
        patterns["powered_by"] = "rule_fallback"
    else:
        patterns["insights"] = _fallback_insights(patterns)
        patterns["powered_by"] = "rule_fallback"

    return patterns


def _fallback_insights(patterns: dict) -> list:
    """Generate rule-based insights when Gemini is unavailable."""
    insights = []

    clusters = patterns.get("clusters", [])
    if clusters:
        top = clusters[0]
        insights.append({
            "insight": f"Emerging {top['issue'].replace('_', ' ')} pattern detected in {top.get('region', 'multiple regions')} — {top['affected_count']} vehicles affected",
            "priority": "HIGH",
            "action": "Initiate CAPA investigation for potential batch/supplier defect"
        })

    region_summary = patterns.get("region_summary", {})
    worst_region = min(region_summary.items(), key=lambda x: x[1]["avg_health"], default=None)
    if worst_region and worst_region[1]["avg_health"] < 60:
        insights.append({
            "insight": f"{worst_region[0]} region has lowest fleet health at {worst_region[1]['avg_health']}% — {worst_region[1]['affected_vehicles']} vehicles with active issues",
            "priority": "HIGH",
            "action": "Deploy preventive maintenance campaign in this region"
        })

    insights.append({
        "insight": f"Fleet-wide health monitoring active across {patterns.get('total_vehicles', 0)} vehicles",
        "priority": "LOW",
        "action": "Continue automated monitoring. No additional action required."
    })

    return insights[:3]
