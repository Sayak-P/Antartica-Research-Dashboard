def generate_ai_insights(station):
    """
    Generate rule-based AI prediction insights based on current station telemetry.
    """
    insights = []
    
    # 1. Energy Analysis
    energy = getattr(station, 'energy', None)
    if energy:
        load_ratio = energy.power_consumption_kw / max(energy.power_generation_kw, 1.0)
        if load_ratio > 0.85 or energy.generator_load_percent > 80:
            insights.append({
                "type": "energy",
                "severity": "high",
                "title": "High Generator Load Advisory",
                "message": f"Power consumption is at {int(load_ratio * 100)}% of total capacity. Consider enabling auxiliary microgrid solar trace."
            })
        elif energy.battery_level_percent < 30:
            insights.append({
                "type": "energy",
                "severity": "high",
                "title": "Critical Battery Reserve Warning",
                "message": f"Battery bank level has dropped to {energy.battery_level_percent}%. Immediate generator cycle required."
            })
        else:
            insights.append({
                "type": "energy",
                "severity": "nominal",
                "title": "Optimal Microgrid Load Balance",
                "message": f"Microgrid operating efficiently at {int(load_ratio * 100)}% capacity. Battery reserves healthy at {energy.battery_level_percent}%."
            })

    # 2. Environment & Weather Analysis
    env = getattr(station, 'environment', None)
    if env:
        if env.wind_speed > 60:
            insights.append({
                "type": "environment",
                "severity": "high",
                "title": "Severe Katabatic Blizzard Alert",
                "message": f"Wind speeds of {env.wind_speed} km/h detected. Recommendation: Lock auxiliary wind turbines and restrict outdoor EVA."
            })
        elif env.temperature < -35:
            insights.append({
                "type": "environment",
                "severity": "medium",
                "title": "Extreme Freeze Warning",
                "message": f"Ambient temperature dropped to {env.temperature}°C. Automated thermal tracing active on water pipelines."
            })
        else:
            insights.append({
                "type": "environment",
                "severity": "nominal",
                "title": "Stable Polar Weather Conditions",
                "message": f"Ambient temperature at {env.temperature}°C with visibility of {env.visibility_km} km."
            })

    # 3. Infrastructure Health Analysis
    infra = getattr(station, 'infrastructure', None)
    if infra:
        if infra.overall_health_percent < 85:
            insights.append({
                "type": "infrastructure",
                "severity": "medium",
                "title": "Subsystem Maintenance Recommended",
                "message": f"Station infrastructure health is at {infra.overall_health_percent}%. Check life support and heating loops."
            })
        else:
            insights.append({
                "type": "infrastructure",
                "severity": "nominal",
                "title": "Infrastructure Nominal",
                "message": f"All {infra.active_sensors}/{infra.total_sensors} telemetry sensors reporting green with {infra.overall_health_percent}% health."
            })

    # 4. Logistics & Reserves Analysis
    logistics = getattr(station, 'logistics', None)
    if logistics:
        if logistics.fuel_reserve_days < 60:
            insights.append({
                "type": "logistics",
                "severity": "high",
                "title": "Critical Fuel Shortage Warning",
                "message": f"Fuel reserves down to {logistics.fuel_reserve_days} days. Prioritize resupply dispatch."
            })
        elif logistics.food_ration_days < 90:
            insights.append({
                "type": "logistics",
                "severity": "medium",
                "title": "Low Food Stock Advisory",
                "message": f"Cold store rations sufficient for {logistics.food_ration_days} days. Restock needed."
            })
        else:
            insights.append({
                "type": "logistics",
                "severity": "nominal",
                "title": "Sufficient Expedition Rations & Fuel",
                "message": f"Fuel reserve covers {logistics.fuel_reserve_days} days ({logistics.fuel_level_liters:,} L); food covers {logistics.food_ration_days} days."
            })

    return insights


def run_what_if_simulation(station, scenario_name):
    """
    Run non-mutating What-If simulation scenarios against station telemetry.
    Supports:
    - Generator Failure
    - Power Failure
    - Extreme Weather
    - Fuel Shortage
    """
    scenario_lower = scenario_name.lower().replace(' ', '_')
    
    energy = getattr(station, 'energy', None)
    current_battery = energy.battery_level_percent if energy else 90.0
    current_consumption = energy.power_consumption_kw if energy else 150.0

    if 'generator' in scenario_lower:
        # Generator Failure Scenario
        backup_hrs = round((current_battery * 5.0) / (current_consumption / 30.0), 1)
        return {
            "scenario": "Generator Failure",
            "batteryImpact": "-12.5% per hour",
            "backupDuration": f"{backup_hrs} hours on battery bank & solar microgrid",
            "riskLevel": "High",
            "recommendedActions": [
                "Automate instant bus transfer to secondary auxiliary generator",
                "Shed non-critical scientific laboratory loads",
                "Increase thermal tracing efficiency on water intake pipeline",
                "Notify NCPOR Mission Operations Desk in Goa"
            ],
            "projectedBatteryIn24h": max(0.0, current_battery - 60.0),
            "projectedTempDrop": "1.8°C indoor drop over 12 hours"
        }

    elif 'power' in scenario_lower:
        # Total Power Failure
        backup_hrs = round((current_battery * 3.5) / (current_consumption / 30.0), 1)
        return {
            "scenario": "Total Power Failure",
            "batteryImpact": "-25.0% per hour",
            "backupDuration": f"{backup_hrs} hours critical emergency reserve",
            "riskLevel": "Critical",
            "recommendedActions": [
                "Activate manual diesel hand-crank emergency generator",
                "Seal living habitat thermal doors to preserve indoor heat",
                "Switch to satellite radio emergency low-power beacon",
                "Prepare expedition crew for shelter-in-place protocol"
            ],
            "projectedBatteryIn24h": 0.0,
            "projectedTempDrop": "5.5°C indoor drop over 6 hours"
        }

    elif 'weather' in scenario_lower:
        # Extreme Weather Scenario
        return {
            "scenario": "140 km/h Katabatic Blizzard",
            "batteryImpact": "-4.0% per hour (Increased HVAC tracing load)",
            "backupDuration": "72+ hours operating buffer",
            "riskLevel": "Medium",
            "recommendedActions": [
                "Feather wind turbine blades to prevent mechanical overspeed damage",
                "Ramp up automated thermal tracing pulse on Lake Priyadarshini pipeline",
                "Restrict crew outdoor movement between station modules",
                "Monitor aerodynamic stilt snowdrift accumulation"
            ],
            "projectedBatteryIn24h": max(20.0, current_battery - 25.0),
            "projectedTempDrop": "0.5°C indoor drop maintained by HVAC"
        }

    elif 'fuel' in scenario_lower:
        # Fuel Shortage Scenario
        logistics = getattr(station, 'logistics', None)
        current_fuel_days = logistics.fuel_reserve_days if logistics else 180
        return {
            "scenario": "Fuel Shortage & Resupply Delay",
            "batteryImpact": "-2.0% per hour (Solar assist prioritized)",
            "backupDuration": f"{current_fuel_days // 2} days under eco-conservation protocol",
            "riskLevel": "Medium",
            "recommendedActions": [
                "Engage Microgrid Eco-Saver mode reducing generation target by 25%",
                "Maximize daytime solar panel array contribution",
                "Schedule priority polar supply vessel or air-drop dispatch",
                "Consolidate habitat space to primary living quarter tier"
            ],
            "projectedBatteryIn24h": current_battery,
            "projectedTempDrop": "Nominal (+21.0°C)"
        }

    else:
        # Default Scenario
        return {
            "scenario": scenario_name,
            "batteryImpact": "-5.0% per hour",
            "backupDuration": "48 hours standard operating buffer",
            "riskLevel": "Low",
            "recommendedActions": [
                "Monitor telemetry dashboard metrics",
                "Perform routine weekly subsystem diagnostics"
            ],
            "projectedBatteryIn24h": max(10.0, current_battery - 20.0),
            "projectedTempDrop": "Nominal"
        }
