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


def run_what_if_simulation(station, simulation_input):
    """
    Run non-mutating User-Driven What-If simulation scenarios against station telemetry.
    Accepts string scenario name OR dictionary of interactive simulation parameters:
    - scenario: str
    - generatorOutputPercent: float (0-100)
    - solarArrayPercent: float (0-100)
    - hvacLoadPercent: float (50-150)
    - shedScientificLoad: bool
    - ambientTempC: float (-60 to -10)
    - windSpeedKmh: float (0 to 180)
    - ecoSaverProtocol: bool
    """
    if isinstance(simulation_input, str):
        params = {"scenario": simulation_input}
    elif isinstance(simulation_input, dict):
        params = simulation_input
    else:
        params = {"scenario": "Generator Failure"}

    scenario_name = params.get('scenario', 'Custom Sandbox')
    scenario_lower = scenario_name.lower().replace(' ', '_')

    # Apply defaults if parameters are omitted for preset scenarios
    if 'generator' in scenario_lower and 'generatorOutputPercent' not in params:
        params.update({
            'generatorOutputPercent': 0.0,
            'solarArrayPercent': 50.0,
            'hvacLoadPercent': 100.0,
            'shedScientificLoad': False,
            'ecoSaverProtocol': False,
        })
    elif 'power' in scenario_lower and 'generatorOutputPercent' not in params:
        params.update({
            'generatorOutputPercent': 0.0,
            'solarArrayPercent': 0.0,
            'hvacLoadPercent': 100.0,
            'shedScientificLoad': False,
            'ecoSaverProtocol': False,
        })
    elif 'weather' in scenario_lower and 'windSpeedKmh' not in params:
        params.update({
            'generatorOutputPercent': 100.0,
            'solarArrayPercent': 20.0,
            'hvacLoadPercent': 130.0,
            'windSpeedKmh': 140.0,
            'ambientTempC': -42.0,
            'shedScientificLoad': False,
            'ecoSaverProtocol': False,
        })
    elif 'fuel' in scenario_lower and 'ecoSaverProtocol' not in params:
        params.update({
            'generatorOutputPercent': 60.0,
            'solarArrayPercent': 100.0,
            'hvacLoadPercent': 80.0,
            'shedScientificLoad': True,
            'ecoSaverProtocol': True,
        })

    # Read base telemetry values
    energy = getattr(station, 'energy', None)
    env = getattr(station, 'environment', None)
    logistics = getattr(station, 'logistics', None)

    current_battery = energy.battery_level_percent if energy else 92.0
    current_fuel_days = logistics.fuel_reserve_days if logistics else 180
    base_gen_kw = energy.power_generation_kw if energy else (240.0 if station.id == 'bharati' else 185.0)
    base_load_kw = energy.power_consumption_kw if energy else (175.0 if station.id == 'bharati' else 142.0)

    # Extract interactive inputs
    gen_pct = float(params.get('generatorOutputPercent', 100.0))
    solar_pct = float(params.get('solarArrayPercent', 100.0))
    hvac_pct = float(params.get('hvacLoadPercent', 100.0))
    shed_sci = bool(params.get('shedScientificLoad', False))
    ambient_temp = float(params.get('ambientTempC', env.temperature if env else -28.0))
    wind_speed = float(params.get('windSpeedKmh', env.wind_speed if env else 45.0))
    eco_mode = bool(params.get('ecoSaverProtocol', False))

    # Calculate effective generation & consumption
    solar_max_kw = 45.0 if station.id == 'bharati' else 30.0
    effective_gen = (base_gen_kw * (gen_pct / 100.0)) + (solar_max_kw * (solar_pct / 100.0))

    # Base load modified by sliders & weather
    wind_penalty_kw = max(0.0, (wind_speed - 80.0) * 0.35)
    sci_savings_kw = 25.0 if shed_sci else 0.0
    eco_savings_kw = 18.0 if eco_mode else 0.0

    effective_load = (base_load_kw * (hvac_pct / 100.0)) + wind_penalty_kw - sci_savings_kw - eco_savings_kw
    effective_load = max(30.0, effective_load)

    net_power = effective_gen - effective_load

    # Battery decay math
    battery_capacity_kwh = 800.0  # 800 kWh battery storage bank
    if net_power < 0:
        deficit_kw = abs(net_power)
        discharge_rate_pct_hr = round((deficit_kw / battery_capacity_kwh) * 100.0, 2)
        battery_hours = round(current_battery / discharge_rate_pct_hr, 1)
        battery_impact_str = f"-{discharge_rate_pct_hr}% / hour"
        backup_duration_str = f"{battery_hours} hours until battery exhaustion"
    else:
        discharge_rate_pct_hr = 0.0
        battery_hours = 999.0
        surplus_kw = round(net_power, 1)
        battery_impact_str = f"+{surplus_kw} kW net charging surplus"
        backup_duration_str = "Indefinite (Grid positive / Stable)"

    # Fuel lifespan math
    diesel_rate_l_hr = (gen_pct / 100.0) * 22.0 * (0.85 if eco_mode else 1.0)
    if diesel_rate_l_hr > 0:
        fuel_liters = current_fuel_days * 528.0  # ~528 L/day baseline
        est_fuel_days = round(fuel_liters / (diesel_rate_l_hr * 24.0), 1)
    else:
        est_fuel_days = current_fuel_days * 2  # Generator off, fuel preserved

    # Thermal decay & pipe freeze calculation
    temp_delta = 21.0 - ambient_temp
    hvac_effective_ratio = (hvac_pct / 100.0) * (0.4 if net_power < -80 else 1.0)
    indoor_drop_rate_hr = round(max(0.0, (temp_delta * 0.065) * (1.0 - hvac_effective_ratio) + (wind_penalty_kw * 0.005)), 2)

    if indoor_drop_rate_hr > 0:
        hours_to_15c = round((21.0 - 15.0) / indoor_drop_rate_hr, 1)
        hours_to_freeze = round((21.0 - 0.0) / indoor_drop_rate_hr, 1)
        thermal_decay_str = f"-{indoor_drop_rate_hr}°C/hr (Drops to 15°C in {hours_to_15c}h)"
    else:
        hours_to_15c = 999.0
        hours_to_freeze = 999.0
        thermal_decay_str = "Nominal (+21.0°C maintained)"

    # Determine risk level
    if battery_hours < 8.0 or hours_to_freeze < 12.0:
        risk_level = "Critical"
    elif battery_hours < 24.0 or hours_to_freeze < 24.0:
        risk_level = "High"
    elif battery_hours < 72.0 or est_fuel_days < 60.0:
        risk_level = "Medium"
    else:
        risk_level = "Low"

    # Generate 24-hour survival curve trajectory points
    survival_curve = []
    temp_batt = current_battery
    temp_room = 21.0
    for h in range(0, 25, 2):
        if net_power < 0:
            temp_batt = max(0.0, round(current_battery - (discharge_rate_pct_hr * h), 1))
        else:
            temp_batt = min(100.0, round(current_battery + (0.5 * h), 1))

        if indoor_drop_rate_hr > 0:
            temp_room = max(ambient_temp, round(21.0 - (indoor_drop_rate_hr * h), 1))

        survival_curve.append({
            "hour": h,
            "batteryPercent": temp_batt,
            "indoorTemp": temp_room
        })

    # Subsystem status matrix
    subsystem_status = {
        "lifeSupport": "OPERATIONAL" if battery_hours > 3.0 else "EMERGENCY POWER ONLY",
        "waterIntakeTrace": "CRITICAL FREEZE RISK" if hours_to_freeze < 16.0 else "NOMINAL HEATING",
        "satcomTransponder": "LOW POWER BEACON" if gen_pct < 20 else "FULL SATELLITE LINK",
        "primaryHeating": "DEGRADED" if hvac_pct < 80 or net_power < -40 else "OPTIMAL"
    }

    # Generate recommended actions based on current live calculation
    recommended_actions = []
    if gen_pct < 50:
        recommended_actions.append("Initiate auxiliary backup diesel generator automatic bus transfer")
    if not shed_sci and net_power < 0:
        recommended_actions.append("Engage instant load-shedding on non-essential scientific instruments (-25 kW)")
    if solar_pct < 80 and env and env.visibility_km > 5:
        recommended_actions.append("Clear snow accumulation from solar tracking arrays (+30 kW peak)")
    if not eco_mode:
        recommended_actions.append("Enable Microgrid Eco-Saver mode to optimize diesel consumption by 15%")
    if hours_to_freeze < 24:
        recommended_actions.append(f"Ramp thermal tracing pulse on Priyadarshini water pipeline before freeze threshold ({hours_to_freeze}h)")
    if not recommended_actions:
        recommended_actions.append("Maintain routine microgrid load balance and automated satellite telemetry monitoring")

    # Dynamic Alternative Options (Comparing options for user to select & apply)
    alternative_options = [
        {
            "id": "eco_defense",
            "title": "Eco-Saver Defense Protocol",
            "description": "Cap generator at 80%, shed scientific load, maximize solar assist, and engage eco-saver protocol.",
            "params": {
                "scenario": "Custom Sandbox",
                "generatorOutputPercent": 80.0,
                "solarArrayPercent": 100.0,
                "hvacLoadPercent": 85.0,
                "shedScientificLoad": True,
                "ambientTempC": ambient_temp,
                "windSpeedKmh": wind_speed,
                "ecoSaverProtocol": True
            },
            "predictedBatteryHours": "72+ hours",
            "predictedFuelDays": f"{int(est_fuel_days * 1.25)} days",
            "riskLevel": "Low",
            "batteryGain": "+45% lifespan boost"
        },
        {
            "id": "maximum_survival",
            "title": "Maximum Survival Isolation Protocol",
            "description": "Isolate habitat core (HVAC 60%), shed all laboratory loads, run generator at 40% micro-cycle.",
            "params": {
                "scenario": "Custom Sandbox",
                "generatorOutputPercent": 40.0,
                "solarArrayPercent": 100.0,
                "hvacLoadPercent": 60.0,
                "shedScientificLoad": True,
                "ambientTempC": ambient_temp,
                "windSpeedKmh": wind_speed,
                "ecoSaverProtocol": True
            },
            "predictedBatteryHours": "120+ hours",
            "predictedFuelDays": f"{int(est_fuel_days * 1.8)} days",
            "riskLevel": "Low",
            "batteryGain": "+180% emergency buffer"
        }
    ]

    return {
        "scenario": scenario_name,
        "inputParams": {
            "generatorOutputPercent": gen_pct,
            "solarArrayPercent": solar_pct,
            "hvacLoadPercent": hvac_pct,
            "shedScientificLoad": shed_sci,
            "ambientTempC": ambient_temp,
            "windSpeedKmh": wind_speed,
            "ecoSaverProtocol": eco_mode
        },
        "effectiveGenKw": round(effective_gen, 1),
        "effectiveLoadKw": round(effective_load, 1),
        "netPowerKw": round(net_power, 1),
        "batteryImpact": battery_impact_str,
        "backupDuration": backup_duration_str,
        "batteryHoursRemaining": battery_hours,
        "estFuelDays": est_fuel_days,
        "projectedTempDrop": thermal_decay_str,
        "hoursToPipeFreeze": hours_to_freeze,
        "riskLevel": risk_level,
        "subsystemStatus": subsystem_status,
        "survivalCurve": survival_curve,
        "recommendedActions": recommended_actions,
        "alternativeOptions": alternative_options
    }

