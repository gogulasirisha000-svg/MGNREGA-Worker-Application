import pandas as pd

def analyze_equity(equity_df):
    '''
    Disaggregates work day allocation and flags equity regression 
    relative to statutory requirements tracking trends.
    '''
    analysis = []
    
    for i, row in equity_df.iterrows():
        b = row['block']
        total = row['total_days_allocated']
        women = row['women_days']
        sc_st = row['sc_st_days']
        
        women_ratio = women / total if total > 0 else 0
        sc_st_ratio = sc_st / total if total > 0 else 0
        
        flags = []
        if women_ratio < 0.33:
            flags.append("Warning: Female ratio below 33% mandate.")
        if sc_st_ratio < 0.20:
            flags.append("Warning: SC/ST representation below 20% floor.")
            
        analysis.append({
            "block": b,
            "total_days": int(total),
            "women_ratio": round(float(women_ratio), 4),
            "sc_st_ratio": round(float(sc_st_ratio), 4),
            "flags": flags,
            "overall_status": "Regression/Non-compliant" if len(flags) > 0 else "Compliant"
        })
        
    return analysis
