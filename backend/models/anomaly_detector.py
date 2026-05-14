import numpy as np
import pandas as pd
from sklearn.ensemble import IsolationForest
from sklearn.cluster import DBSCAN

def detect_payment_delays(payments_df):
    '''
    Detects payment delay anomalies using Isolation Forest, focusing on consistently
    exceeding the 15-day statutory limit.
    '''
    # Extract features: delay_days
    # For a robust approach, we aggregate by block and identify anomalous blocks
    block_stats = payments_df.groupby('block').agg(
        avg_delay=('delay_days', 'mean'),
        std_delay=('delay_days', 'std'),
        max_delay=('delay_days', 'max'),
        limit_exceeded_ratio=('delay_days', lambda x: (x > 15).mean())
    ).reset_index()
    
    # Fill any NaNs
    block_stats = block_stats.fillna(0)
    
    # We use IF to find anomalous blocks with consistently high delay and breaches
    features = block_stats[['avg_delay', 'limit_exceeded_ratio']]
    clf = IsolationForest(contamination=0.2, random_state=42)
    clf.fit(features)
    
    preds = clf.predict(features) # -1 is anomaly
    
    # We only care about anomalies that are higher than average delay
    overall_avg = block_stats['avg_delay'].mean()
    
    anomalous_blocks = []
    for i, row in block_stats.iterrows():
        is_anomaly = preds[i] == -1
        
        anomalous_blocks.append({
            "block": row['block'],
            "avg_delay": float(row['avg_delay']),
            "exceeded_ratio": float(row['limit_exceeded_ratio']),
            "is_anomaly": bool(is_anomaly),
            "alert": f"Consistent violation of 15-day limit. Exceeded ratio: {row['limit_exceeded_ratio']:.2%}" if is_anomaly else "Nominal"
        })
            
    return anomalous_blocks
    
def detect_ghost_workers(attendance_df):
    '''
    Identifies suspicious patterns in attendance records. 
    Typical ghost worker signature: perfectly uniform attendance (confidence score approaches 1),
    cluster of workers with identical unvarying days worked.
    '''
    # We use DBSCAN to cluster job cards within a block to find "too dense" similar patterns 
    # indicating artificial uniform generation.
    alerts = []
    blocks = attendance_df['block'].unique()
    
    for b in blocks:
        block_data = attendance_df[attendance_df['block'] == b]
        if len(block_data) < 5: continue
        
        features = block_data[['days_worked', 'uniformity_score']]
        # DBSCAN to find clusters of identical attendance patterns
        # Epsilon is small to find nearly identical values
        db = DBSCAN(eps=2.0, min_samples=3).fit(features)
        
        block_data['cluster'] = db.labels_
        
        # Consider a cluster suspicious if it has high uniformity and many identical days
        for cluster_id in block_data['cluster'].unique():
            if cluster_id == -1: continue # Noise
            
            cluster_cards = block_data[block_data['cluster'] == cluster_id]
            avg_uniformity = cluster_cards['uniformity_score'].mean()
            
            # High uniformity and high days worked
            if avg_uniformity > 0.90 and len(cluster_cards) > 5:
                alerts.append({
                    "block": b,
                    "cluster_size": len(cluster_cards),
                    "avg_days": float(cluster_cards['days_worked'].mean()),
                    "pattern": "Highly uniform attendance across multiple job cards indicating potential ghost workers.",
                    "sample_cards": cluster_cards['job_card'].head(3).tolist()
                })
                
    return alerts
