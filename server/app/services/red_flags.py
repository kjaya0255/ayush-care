"""
Sub-millisecond red flag interceptor
<0.5ms regex-based scan for life-threatening symptoms
"""

import re
from typing import List, Tuple
from dataclasses import dataclass


@dataclass
class RedFlagResult:
    triggered: bool
    matched_conditions: List[str]
    matched_phrases: List[str]


# ─── Audited Red Flag Patterns ───────────────────────────────────────────────

RED_FLAG_PATTERNS = {
    "acute_coronary_syndrome": re.compile(
        r'\b('
        r'crushing\s+(chest|heart)\s*pain|'
        r'(chest|cardiac)\s+pain\s+.{0,30}(left\s+arm|jaw|shoulder)|'
        r'left\s+arm\s+.{0,20}(pain|numb|radiat)|'
        r'diaphoresis.*chest|'
        r'heart\s+attack|myocardial\s+infarction|'
        r'सीने\s+में\s+(तेज|कुचलने\s+वाला)\s+दर्द|'
        r'बाएं\s+हाथ\s+में\s+दर्द'
        r')\b',
        re.IGNORECASE
    ),
    "cerebrovascular_accident": re.compile(
        r'\b('
        r'facial\s+(droop|weakness|asymmetry)|'
        r'(sudden|acute)\s+(weakness|numbness)\s+(left|right)\s+(arm|leg)|'
        r'unilateral\s+(limb|arm|leg)\s+weakness|'
        r'speech\s+(slurr|slurred|difficult)|'
        r'sudden\s+(blurred|loss\s+of)\s+vision|'
        r'stroke|'
        r'चेहरे\s+की\s+कमजोरी|'
        r'एक\s+तरफ\s+(हाथ|पैर)\s+में\s+कमजोरी'
        r')\b',
        re.IGNORECASE
    ),
    "acute_respiratory_failure": re.compile(
        r'\b('
        r'stridor|cyanosis|severe\s+(dyspnea|breathlessness)|'
        r'cannot\s+breathe|'
        r'(lips?|fingers?|nails?)\s+(turned|turning|are)\s+(blue|purple)|'
        r'respiratory\s+(arrest|failure)|'
        r'सांस\s+नहीं\s+(आ\s+रही|ले\s+पा\s+रहे)|'
        r'होंठ\s+नीले'
        r')\b',
        re.IGNORECASE
    ),
    "massive_internal_bleeding": re.compile(
        r'\b('
        r'hematemesis|vomiting\s+(bright\s+red\s+blood|blood)|'
        r'melena|(dark|black|tarry)\s+(stool|stools)|'
        r'sudden\s+(collapse|loss\s+of\s+consciousness)|'
        r'postural\s+collapse|'
        r'खून\s+की\s+उल्टी|'
        r'मल\s+में\s+खून.*चक्कर'
        r')\b',
        re.IGNORECASE
    ),
}


def scan_for_red_flags(text: str) -> RedFlagResult:
    """
    Scan input text for life-threatening symptoms in <0.5ms.
    
    Covers:
    - Acute Coronary Syndrome
    - Cerebrovascular Accidents  
    - Acute Respiratory Failure
    - Massive Internal Bleeding
    
    Args:
        text: Patient-reported complaint or symptom description
    
    Returns:
        RedFlagResult with triggered status and matched conditions
    """
    matched_conditions = []
    matched_phrases = []
    
    for condition, pattern in RED_FLAG_PATTERNS.items():
        match = pattern.search(text)
        if match:
            matched_conditions.append(condition)
            matched_phrases.append(match.group(0))
    
    return RedFlagResult(
        triggered=len(matched_conditions) > 0,
        matched_conditions=matched_conditions,
        matched_phrases=matched_phrases
    )
