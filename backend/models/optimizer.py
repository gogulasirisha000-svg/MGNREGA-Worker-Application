import numpy as np
from scipy.optimize import linprog
import pandas as pd

def optimize_allocation(households: pd.DataFrame, total_available_days: int) -> dict:
    '''
    Allocates available sanctioned work days across registered worker households
    maximizing total days allocated subject to gender ratio constraints (minimum 33% women)
    and SC/ST share floor (minimum 20%).
    
    households DataFrame expects columns:
    - hh_id: str
    - max_days_requested: int
    - is_female: bool/int (1 or 0)
    - is_scst: bool/int (1 or 0)
    '''
    n = len(households)
    if n == 0:
        return {"status": "No households provided", "allocation": {}}
        
    c = -np.ones(n) # Maximize sum(x_i) -> minimize -sum(x_i)
    
    # Inequality constraints (A_ub @ x <= b_ub)
    # 1. Total allocation <= total_available_days
    # sum(x_i) <= total_available_days
    A_total = np.ones((1, n))
    b_total = np.array([total_available_days])
    
    # 2. Gender ratio: sum(is_female_i * x_i) >= 0.33 * sum(x_i)
    # => sum((0.33 - is_female_i) * x_i) <= 0
    A_gender = (0.33 - households['is_female'].astype(float)).values.reshape(1, n)
    b_gender = np.array([0])
    
    # 3. SC/ST ratio: sum(is_scst_i * x_i) >= 0.20 * sum(x_i)
    # => sum((0.20 - is_scst_i) * x_i) <= 0
    A_scst = (0.20 - households['is_scst'].astype(float)).values.reshape(1, n)
    b_scst = np.array([0])
    
    A_ub = np.vstack([A_total, A_gender, A_scst])
    b_ub = np.concatenate([b_total, b_gender, b_scst])
    
    # Bounds: 0 <= x_i <= max_days_requested_i
    bounds = [(0, row['max_days_requested']) for _, row in households.iterrows()]
    
    # Run linear programming optimization
    res = linprog(c, A_ub=A_ub, b_ub=b_ub, bounds=bounds, method='highs')
    
    if res.success:
        allocations = np.floor(res.x).astype(int)
        
        # Statutory checks
        total_allocated = allocations.sum()
        if total_allocated == 0:
            female_ratio = 0
            scst_ratio = 0
        else:
            female_ratio = (allocations * households['is_female']).sum() / total_allocated
            scst_ratio = (allocations * households['is_scst']).sum() / total_allocated
            
        return {
            "status": "Optimal",
            "statutory_compliance": {
                "total_days_allocated": int(total_allocated),
                "female_ratio": float(female_ratio),
                "scst_ratio": float(scst_ratio),
                "is_compliant": female_ratio >= 0.329 and scst_ratio >= 0.199
            },
            "allocations": dict(zip(households['hh_id'], allocations.tolist()))
        }
    else:
        return {
            "status": "Infeasible",
            "message": res.message
        }
