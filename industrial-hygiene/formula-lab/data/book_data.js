window.IH_BOOK_DATA = {
  "meta": {
    "title": "만지면서 이해하는 산업위생 공식",
    "subtitle": "인터랙티브 HTML 학습북 · 전 주차(w01~w14) 완결편",
    "card_count": 44,
    "verified_count": 44,
    "public_mode": true
  },
  "chapters": [
    {
      "week": 1,
      "part": "Part I. 산업위생의 기초",
      "chapter_title": "산업위생 개론과 재해통계·역학",
      "card_ids": [
        "w01_accident_rates",
        "w01_heinrich_ratios",
        "w01_epidemiology_2x2"
      ]
    },
    {
      "week": 2,
      "part": "Part I. 산업위생의 기초",
      "chapter_title": "작업환경측정 I — 입자·시료채취·분석",
      "card_ids": [
        "w02_particle_deposition",
        "w02_ppm_mgm3",
        "w02_sorbent_breakthrough",
        "w02_loq_min_time",
        "w02_series_fick_error",
        "w02_eff_sg_vhr_beer"
      ]
    },
    {
      "week": 3,
      "part": "Part I. 산업위생의 기초",
      "chapter_title": "작업환경측정 II — 노출기준과 통계 판정",
      "card_ids": [
        "w03_twa_denominator",
        "w03_brief_scala_osha",
        "w03_mixture_ei_tlvmix",
        "w03_sae_ucl_lcl",
        "w03_lognormal_x95"
      ]
    },
    {
      "week": 4,
      "part": "Part II. 유해인자와 건강영향",
      "chapter_title": "산업독성학 I — 용량·반응과 역치",
      "card_ids": [
        "w04_dose_response_mos",
        "w04_shd_adi_air",
        "w04_clearance_interactions"
      ]
    },
    {
      "week": 5,
      "part": "Part II. 유해인자와 건강영향",
      "chapter_title": "산업독성학 II — 가스·분진·중금속",
      "card_ids": [
        "w05_irritant_solubility_asbestos"
      ]
    },
    {
      "week": 6,
      "part": "Part II. 유해인자와 건강영향",
      "chapter_title": "소음·진동",
      "card_ids": [
        "w06_noise_dose",
        "w06_db_addition",
        "w06_spl_pwl_wavelength",
        "w06_tl_absorption_rt",
        "w06_nrr_hearing_vib"
      ]
    },
    {
      "week": 7,
      "part": "Part II. 유해인자와 건강영향",
      "chapter_title": "물리적 유해인자 II — 온열·기압·방사선·조명",
      "card_ids": [
        "w07_heat_balance_wbgt",
        "w07_pressure_decompression",
        "w07_radiation_dose_decay",
        "w07_inverse_square_light_od"
      ]
    },
    {
      "week": 9,
      "part": "Part III. 작업환경 관리",
      "chapter_title": "산업환기 I — 유체역학·전체환기",
      "card_ids": [
        "w09_pitot_tp_sp_vp",
        "w09_dilution_derivation",
        "w09_gas_continuity_reynolds",
        "w09_five_ventilation_decay",
        "w09_stokes_settling"
      ]
    },
    {
      "week": 10,
      "part": "Part III. 작업환경 관리",
      "chapter_title": "산업환기 II — 국소배기·덕트·송풍기",
      "card_ids": [
        "w10_dalla_valle",
        "w10_slot_canopy_enclosure",
        "w10_hood_ce_sp",
        "w10_duct_friction_32x",
        "w10_regain_balance_filter",
        "w10_fan_laws_power_curve"
      ]
    },
    {
      "week": 11,
      "part": "Part III. 작업환경 관리",
      "chapter_title": "생물학적 유해인자·BEI",
      "card_ids": [
        "w11_bei_half_life_wipe"
      ]
    },
    {
      "week": 12,
      "part": "Part III. 작업환경 관리",
      "chapter_title": "인간공학과 근골격계질환",
      "card_ids": [
        "w12_niosh_rwl_li"
      ]
    },
    {
      "week": 13,
      "part": "Part III. 작업환경 관리",
      "chapter_title": "개인보호구와 작업생리",
      "card_ids": [
        "w13_respirator_pf_muc",
        "w13_rmr_hertig_rest",
        "w13_local_ms_heartrate"
      ]
    },
    {
      "week": 14,
      "part": "Part IV. 제도와 실무",
      "chapter_title": "산업안전보건법규와 관리제도",
      "card_ids": [
        "w14_sampling_law_calculators"
      ]
    }
  ],
  "cards": [
    {
      "id": "w01_accident_rates",
      "category": "재해·역학",
      "title": "도수율(×10⁶) · 강도율(×10³) · 연천인율 · 종합재해지수",
      "question": "같은 사고 1건에서 재해자가 2명 나오면 도수율과 연천인율은 왜 다르게 변할까?",
      "usage": "사업장의 재해 발생 빈도(도수율)·심각도(강도율)·근로자 천 명당 피해(연천인율)와 종합재해지수(FSI)를 산출·비교할 때",
      "mode": [
        "이해",
        "암기"
      ],
      "priority": 1,
      "source_tags": [
        "슬라이드",
        "교재",
        "quiz"
      ],
      "stats": {
        "unique_q": 26,
        "total_appearances": 44,
        "last_year": 2022
      },
      "cross_refs": [
        "w01_heinrich_ratios",
        "w01_epidemiology_2x2"
      ],
      "formula_parts": [
        {
          "kind": "term",
          "text": "도수율(FR)",
          "term": "fr"
        },
        {
          "kind": "sym",
          "text": " = (건수 / 연근로시간) × "
        },
        {
          "kind": "const",
          "text": "10⁶",
          "term": "fr",
          "blank": "10⁶"
        },
        {
          "kind": "sep",
          "text": "  ·  "
        },
        {
          "kind": "term",
          "text": "강도율(SR)",
          "term": "sr"
        },
        {
          "kind": "sym",
          "text": " = (손실일수 / 연근로시간) × "
        },
        {
          "kind": "const",
          "text": "10³",
          "term": "sr",
          "blank": "10³"
        },
        {
          "kind": "sep",
          "text": "  ·  "
        },
        {
          "kind": "term",
          "text": "연천인율",
          "term": "ir"
        },
        {
          "kind": "sym",
          "text": " ≈ "
        },
        {
          "kind": "const",
          "text": "2.4",
          "term": "ir",
          "blank": "2.4"
        },
        {
          "kind": "term",
          "text": "·FR",
          "term": "fr"
        }
      ],
      "formula_terms": [
        {
          "term": "fr",
          "label": "도수율 (FR, ×10⁶)",
          "kind": "암기",
          "note": "연근로시간 100만 시간당 재해 '발생건수'. 분자가 재해자수가 아니라 건수임에 주의!"
        },
        {
          "term": "sr",
          "label": "강도율 (SR, ×10³)",
          "kind": "암기",
          "note": "연근로시간 1,000시간당 근로손실일수. 재해의 경중(심각도)을 나타냄"
        },
        {
          "term": "loss",
          "label": "근로손실일수 (사망 7,500일)",
          "kind": "암기",
          "note": "사망·장해 1~3급 = 7,500일, 휴업재해 = 휴업일수 × (300 / 365)"
        },
        {
          "term": "ir",
          "label": "연천인율 (≈ 2.4 × FR)",
          "kind": "이해",
          "note": "근로자 1,000명당 연간 '재해자수'. 1인 연 2,400시간·1건=1명 가정 시 도수율의 2.4배"
        },
        {
          "term": "fsi",
          "label": "종합재해지수 (FSI = √(FR×SR))",
          "kind": "이해",
          "note": "도수율과 강도율의 기하평균으로 빈도와 강도를 동시에 평가"
        }
      ],
      "variables": [
        {
          "sym": "FR",
          "name": "도수율 (빈도율)",
          "unit": "건 / 10⁶ h",
          "warn": "분자는 '재해자수'가 아니라 '재해발생건수'! (한 사고로 2명 다쳐도 1건)"
        },
        {
          "sym": "SR",
          "name": "강도율",
          "unit": "일 / 10³ h",
          "warn": "승수가 10⁶이 아니라 10³! 휴업일수가 주어지면 반드시 ×(300/365) 환산"
        },
        {
          "sym": "연천인율",
          "name": "연간 천인율",
          "unit": "명 / 1,000명",
          "warn": "분자는 '재해자수(사상자수)', 분모는 연평균 근로자수(근무시간 미반영)"
        },
        {
          "sym": "FSI",
          "name": "종합재해지수",
          "unit": "무차원",
          "warn": "FSI = √(도수율 × 강도율). 산술평균 (FR+SR)/2가 아님!"
        }
      ],
      "unit_check": "연천인율 / 도수율 = (재해자/N × 10³) / (건수/(N·2400) × 10⁶) = 2.4 × (재해자/건수)",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w01_accident_rates.html",
        "fallback_svg": "../../figures/w01_accident_rates.svg",
        "media_slot": "w01/w01_accident_rates.mp4",
        "media_available": null
      },
      "worked_example": {
        "prompt": "상시근로자 1,000명이 1일 8시간씩 매월 25일(연 12개월) 근무하는 사업장에서 1년간 6건의 재해로 8명의 재해자가 발생하고, 총 휴업일수가 73일이었다. 도수율(FR), 근로손실일수, 강도율(SR), 연천인율, 종합재해지수(FSI)를 구하시오.",
        "steps": [
          "연근로시간 합계: 1,000명 × 8 h/일 × 25일/월 × 12월 = 2,400,000 시간 (1인당 연 2,400시간)",
          "도수율(FR): 분자는 '재해건수(6건)' → (6 / 2,400,000) × 10⁶ = 2.50",
          "근로손실일수 및 강도율(SR): 손실일수 = 73 × (300/365) = 60.0일 → SR = (60 / 2,400,000) × 10³ = 0.025",
          "연천인율 및 종합재해지수: 연천인율 = (8 / 1,000) × 1,000 = 8.0명(재해자수 기준!), FSI = √(2.50 × 0.025) = 0.25"
        ],
        "verify_expr": "round(6 / (1000 * 8 * 25 * 12) * 1000000, 2) == 2.5 and round(73 * 300 / 365, 2) == 60.0 and round(60 / 2400000 * 1000, 3) == 0.025 and round(sqrt(2.5 * 0.025), 2) == 0.25"
      },
      "traps": [
        "문제에 '6건의 재해로 8명의 재해자'가 동시에 나오면 도수율은 6건, 연천인율은 8명을 대입해야 한다!",
        "도수율은 ×10⁶(100만 시간), 강도율은 ×10³(1,000시간) — 승수 0의 개수 혼동이 단골 실수",
        "사망 시 근로손실일수는 7,500일, 휴업일수는 300/365를 곱해 평일 기준 손실일수로 환산"
      ],
      "week": 1,
      "chapter_title": "산업위생 개론과 재해통계·역학",
      "part": "Part I. 산업위생의 기초",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    },
    {
      "id": "w01_heinrich_ratios",
      "category": "재해·역학",
      "title": "하인리히 (1:29:300 · 1:4) vs 버드 (1:10:30:600 · 1:5)",
      "question": "중대재해 1건 아래에는 얼마나 많은 아차사고와 숨은 간접비가 잠겨 있을까?",
      "usage": "재해 피라미드(무상해·아차사고 예방 원리)와 재해손실비(직접비 vs 간접비)를 하인리히·버드 기준으로 추정할 때",
      "mode": [
        "암기",
        "이해"
      ],
      "priority": 1,
      "source_tags": [
        "슬라이드",
        "교재",
        "quiz"
      ],
      "stats": {
        "unique_q": 16,
        "total_appearances": 28,
        "last_year": 2021
      },
      "cross_refs": [
        "w01_accident_rates",
        "w01_epidemiology_2x2"
      ],
      "formula_parts": [
        {
          "kind": "term",
          "text": "하인리히 ",
          "term": "h_ratio"
        },
        {
          "kind": "const",
          "text": "1 : 29 : 300",
          "term": "h_ratio",
          "blank": "1:29:300"
        },
        {
          "kind": "sym",
          "text": " (비용 "
        },
        {
          "kind": "const",
          "text": "1 : 4",
          "term": "h_cost",
          "blank": "1:4"
        },
        {
          "kind": "sym",
          "text": ")"
        },
        {
          "kind": "sep",
          "text": "   vs   "
        },
        {
          "kind": "term",
          "text": "버드 ",
          "term": "b_ratio"
        },
        {
          "kind": "const",
          "text": "1 : 10 : 30 : 600",
          "term": "b_ratio",
          "blank": "1:10:30:600"
        },
        {
          "kind": "sym",
          "text": " (비용 "
        },
        {
          "kind": "const",
          "text": "1 : 5",
          "term": "b_cost",
          "blank": "1:5"
        },
        {
          "kind": "sym",
          "text": ")"
        }
      ],
      "formula_terms": [
        {
          "term": "h_ratio",
          "label": "하인리히 1 : 29 : 300",
          "kind": "암기",
          "note": "중상(사망) 1 : 경상 29 : 무상해사고(유사재해) 300 (총 330건)"
        },
        {
          "term": "h_cost",
          "label": "하인리히 비용비 1 : 4 (총 5배)",
          "kind": "암기",
          "note": "직접비(산재보험급여) 1 : 간접비(생산손실·설비복구 등) 4 → 총손실비 = 직접비 × 5"
        },
        {
          "term": "b_ratio",
          "label": "버드 1 : 10 : 30 : 600",
          "kind": "암기",
          "note": "중상/사망 1 : 경상 10 : 무상해 물적손실 30 : 아차사고(위험순간) 600 (총 641건)"
        },
        {
          "term": "b_cost",
          "label": "버드 빙산비 1 : 5 (비보험 물적·기타)",
          "kind": "암기",
          "note": "보험비용 1 : 비보험 물적손실 5~50(대표 1:5) + 비보험 기타손실 1~3"
        }
      ],
      "variables": [
        {
          "sym": "직접비",
          "name": "산재보험 급여·치료비",
          "unit": "만 원",
          "warn": "수면 위에 드러난 빙산의 일각(요양·휴업·장해·유족급여 등)"
        },
        {
          "sym": "간접비",
          "name": "생산차질·설비손실·교육비",
          "unit": "만 원",
          "warn": "하인리히는 직접비의 4배! '간접비'와 '총손실비(=직접비×5)'를 혼동 금지"
        },
        {
          "sym": "총손실비",
          "name": "직접비 + 간접비",
          "unit": "만 원",
          "warn": "하인리히: 직접비 × (1+4) = 5배 / 버드(1:5 적용 시): 직접비 × 6배"
        }
      ],
      "unit_check": "총손실비 = 직접비 × (1 + 간접비 배수)  [하인리히 ×5, 간접비만 물으면 ×4]",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w01_heinrich_ratios.html",
        "fallback_svg": "../../figures/w01_heinrich_ratios.svg",
        "media_slot": "w01/w01_heinrich_ratios.mp4",
        "media_available": null
      },
      "worked_example": {
        "prompt": "어느 사업장에서 산업재해로 직접손실비 300만 원이 발생하였다. 하인리히 방식(1:4)으로 추정한 간접비와 총 재해손실비는 각각 얼마인가? 또한 중상해가 2건 발생했을 때 하인리히 법칙에 따른 경상과 무상해사고 건수는?",
        "steps": [
          "하인리히 간접비 (직접비의 4배): 300만 원 × 4 = 1,200만 원",
          "하인리히 총 재해손실비 (직접비 + 간접비 = 5배): 300 + 1,200 = 1,500만 원 (버드 1:5 기준 시 300 × 6 = 1,800만 원)",
          "사고 피라미드 비례(1:29:300): 중상 2건 → 경상 2×29 = 58건, 무상해(유사재해) 2×300 = 600건"
        ],
        "verify_expr": "300 * 4 == 1200 and 300 * (1 + 4) == 1500 and 300 * (1 + 5) == 1800 and 2 * 29 == 58 and 2 * 300 == 600"
      },
      "traps": [
        "문제가 '간접비(×4 = 1,200만 원)'를 묻는지 '총 재해손실비(×5 = 1,500만 원)'를 묻는지 반드시 끝까지 읽기!",
        "하인리히(3단계 1:29:300)와 버드(4단계 1:10:30:600, 물적손실 30 포함)의 숫자 배열 혼동 주의",
        "하인리히의 '주요재해 : 유사재해(무상해사고)' 비율은 1 : 300 (경상 29와 혼동 금지)"
      ],
      "week": 1,
      "chapter_title": "산업위생 개론과 재해통계·역학",
      "part": "Part I. 산업위생의 기초",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    },
    {
      "id": "w01_epidemiology_2x2",
      "category": "재해·역학",
      "title": "2×2 역학표: 상대위험도(RR) · 교차비(OR) · 유병률(P=I×D) · 민감도·특이도",
      "question": "같은 2×2 표에서 가로로 나누면 RR, 대각선으로 곱하면 OR, 세로로 나누면 민감도·특이도?",
      "usage": "코호트 연구(RR·AR), 환자-대조군 연구(OR), 단면 유병률(P=I×D), 건강진단 선별검사 타당도(민감도·특이도)를 구분·계산할 때",
      "mode": [
        "이해",
        "암기"
      ],
      "priority": 1,
      "source_tags": [
        "슬라이드",
        "교재",
        "quiz"
      ],
      "stats": {
        "unique_q": 15,
        "total_appearances": 24,
        "last_year": 2021
      },
      "cross_refs": [
        "w01_accident_rates",
        "w04_dose_response_mos"
      ],
      "formula_parts": [
        {
          "kind": "term",
          "text": "RR",
          "term": "rr"
        },
        {
          "kind": "sym",
          "text": " = [a/(a+b)] / [c/(c+d)]"
        },
        {
          "kind": "sep",
          "text": "  ·  "
        },
        {
          "kind": "term",
          "text": "OR",
          "term": "or"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "const",
          "text": "ad / bc",
          "term": "or",
          "blank": "ad/bc"
        },
        {
          "kind": "sep",
          "text": "  ·  "
        },
        {
          "kind": "term",
          "text": "P",
          "term": "prev"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "const",
          "text": "I × D",
          "term": "prev",
          "blank": "I×D"
        }
      ],
      "formula_terms": [
        {
          "term": "rr",
          "label": "상대위험도 (RR, 가로 비율)",
          "kind": "이해",
          "note": "코호트 연구: 노출군 발생률 Ie ÷ 비노출군 발생률 Iu. RR=1이면 연관 없음, >1 위험, <1 방어"
        },
        {
          "term": "ar",
          "label": "기여위험도 (AR = Ie - Iu)",
          "kind": "이해",
          "note": "나눗셈(RR)이 아니라 뺄셈! 유해요인 노출로 순수하게 증가한 발병률"
        },
        {
          "term": "or",
          "label": "교차비 / 오즈비 (OR = ad/bc)",
          "kind": "암기",
          "note": "환자-대조군 연구의 대각선 교차곱 비율. 희귀질환(발병률 낮음)일수록 OR ≈ RR"
        },
        {
          "term": "prev",
          "label": "유병률 (P = I × D)",
          "kind": "암기",
          "note": "유병률(P) = 발생률(I) × 평균이환기간(D). 치료로 생존기간 D가 길어지면 P는 증가!"
        },
        {
          "term": "sens_spec",
          "label": "민감도 a/(a+c) · 특이도 d/(b+d)",
          "kind": "이해",
          "note": "선별검사 세로 비율: 민감도=환자를 양성으로, 특이도=정상인을 음성으로 판정"
        }
      ],
      "variables": [
        {
          "sym": "a, b",
          "name": "노출군(검사 양성) 환자 · 정상",
          "unit": "명",
          "warn": "2×2 표의 첫째 행(노출군 합 = a+b)"
        },
        {
          "sym": "c, d",
          "name": "비노출군(검사 음성) 환자 · 정상",
          "unit": "명",
          "warn": "2×2 표의 둘째 행(비노출군 합 = c+d). 세로 합: 환자=a+c, 정상=b+d"
        },
        {
          "sym": "RR / AR",
          "name": "상대위험도 / 기여위험도",
          "unit": "비 / 율차",
          "warn": "RR은 비율(Ie/Iu), AR은 차이(Ie−Iu). 기출에서 두 정의를 바꿔치는 함정 빈출!"
        },
        {
          "sym": "P, I, D",
          "name": "유병률, 발생률, 평균이환기간",
          "unit": "비율, /년, 년",
          "warn": "발생률 I는 '신규 환자', 유병률 P는 '특정 시점 기존+신규 전체 환자'"
        }
      ],
      "unit_check": "RR = (명/명)/(명/명) = 무차원 · P = (1/년) × (년) = 무차원(비율)",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w01_epidemiology_2x2.html",
        "fallback_svg": "../../figures/w01_epidemiology_2x2.svg",
        "media_slot": "w01/w01_epidemiology_2x2.mp4",
        "media_available": null
      },
      "worked_example": {
        "prompt": "2×2 표에서 노출군(환자 a=40, 정상 b=60)과 비노출군(환자 c=10, 정상 d=90)이 조사되었다. 상대위험도(RR), 기여위험도(AR), 교차비(OR), 그리고 이를 선별검사 표로 볼 때의 민감도·특이도를 구하고, 발생률 I=0.02/년·이환기간 D=5년일 때 유병률 P를 구하시오.",
        "steps": [
          "가로 발생률 계산: 노출군 Ie = 40/(40+60) = 0.40, 비노출군 Iu = 10/(10+90) = 0.10",
          "상대위험도(RR)와 기여위험도(AR): RR = 0.40 / 0.10 = 4.0배, AR = 0.40 − 0.10 = 0.30 (30%p)",
          "교차비(OR, 대각선 곱): OR = (a×d)/(b×c) = (40×90)/(60×10) = 3,600 / 600 = 6.0",
          "세로 비율(선별검사) & 유병률: 민감도 = 40/(40+10) = 80%, 특이도 = 90/(60+90) = 60%, P = 0.02 × 5 = 0.10 (10%)"
        ],
        "verify_expr": "round((40 / 100) / (10 / 100), 2) == 4.0 and round((40 * 90) / (60 * 10), 2) == 6.0 and round(40 / 100 - 10 / 100, 2) == 0.3 and round(40 / 50, 2) == 0.8 and round(90 / 150, 2) == 0.6 and round(0.02 * 5, 2) == 0.1"
      },
      "traps": [
        "상대위험도(RR) = 1은 '노출과 질병 발생 사이에 연관 없음' (RR > 1 위험 증가, RR < 1 방어효과)",
        "기여위험도(AR)는 Ie − Iu (뺄셈)이지 Ie / Iu (나눗셈)가 아니다! 기출 최빈 오답 선지",
        "유병률 P = I × D (나눗셈 I/D가 아님). 신약 개발로 사망하지 않고 오래 앓으면 D↑ → P↑"
      ],
      "week": 1,
      "chapter_title": "산업위생 개론과 재해통계·역학",
      "part": "Part I. 산업위생의 기초",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    },
    {
      "id": "w02_particle_deposition",
      "category": "농도·분석",
      "title": "입자 크기와 침착 부위 (100 / 10 / 4 μm) · 사이클론 분립",
      "question": "왜 100 μm 먼지는 코에서 걸리고, 4 μm 미만만 폐포 깊숙이 도달할까?",
      "usage": "호흡기 부위별(상기도·기관지·폐포) 입자 침착 기전을 이해하고, 흡입성·흉곽성·호흡성 분진의 50% 절단입경(d₅₀) 기준을 적용할 때",
      "mode": [
        "암기",
        "이해"
      ],
      "priority": 1,
      "source_tags": [
        "슬라이드",
        "교재",
        "quiz"
      ],
      "stats": {
        "unique_q": 14,
        "total_appearances": 23,
        "last_year": 2022
      },
      "cross_refs": [
        "w09_stokes_settling",
        "w02_sampling_concentration"
      ],
      "formula_parts": [
        {
          "kind": "term",
          "text": "η(d₅₀) = 0.50",
          "term": "d50"
        },
        {
          "kind": "sep",
          "text": "   :   "
        },
        {
          "kind": "term",
          "text": "흡입성 ",
          "term": "inh"
        },
        {
          "kind": "const",
          "text": "100 μm",
          "term": "inh",
          "blank": "100"
        },
        {
          "kind": "sep",
          "text": "  ·  "
        },
        {
          "kind": "term",
          "text": "흉곽성 ",
          "term": "tho"
        },
        {
          "kind": "const",
          "text": "10 μm",
          "term": "tho",
          "blank": "10"
        },
        {
          "kind": "sep",
          "text": "  ·  "
        },
        {
          "kind": "term",
          "text": "호흡성 ",
          "term": "resp"
        },
        {
          "kind": "const",
          "text": "4 μm",
          "term": "resp",
          "blank": "4"
        }
      ],
      "formula_terms": [
        {
          "term": "d50",
          "label": "50% 절단입경 (d₅₀)",
          "kind": "이해",
          "note": "채취효율 또는 투과율이 정확히 50%가 되는 공기역학적 직경(μm)"
        },
        {
          "term": "inh",
          "label": "흡입성 (100 μm)",
          "kind": "암기",
          "note": "코·입으로 흡입 가능한 전체 입자. >25 μm는 비강·인두에서 관성충돌로 포집"
        },
        {
          "term": "tho",
          "label": "흉곽성 (10 μm)",
          "kind": "암기",
          "note": "후두를 지나 기관·주기관지(흉곽 내부)까지 도달하는 입자"
        },
        {
          "term": "resp",
          "label": "호흡성 (4 μm)",
          "kind": "암기",
          "note": "폐포(가스교환 부위)까지 도달해 규폐증·진폐증을 유발. 사이클론으로 분리 채취"
        }
      ],
      "variables": [
        {
          "sym": "dₐ",
          "name": "공기역학적 직경",
          "unit": "μm",
          "warn": "비중 1인 구형 입자로 환산한 등가 직경 — 모양·밀도가 달라도 침강 거동으로 통일"
        },
        {
          "sym": "d₅₀",
          "name": "50% 절단입경",
          "unit": "μm",
          "warn": "100% 차단 입경(임계입경)이 아니라 '50% 통과/채취' 지점!"
        },
        {
          "sym": "침착기전",
          "name": "관성충돌 · 중력침강 · 확산",
          "unit": "구분",
          "warn": "큰 입자(>5 μm)=관성충돌, 중간(1~5 μm)=중력침강, 초미세(<0.5 μm)=브라운 확산"
        }
      ],
      "unit_check": "Stk ∝ (ρₚ · dₐ² · v) / (18 · μ · D) = 무차원 (입경 제곱에 비례해 관성충돌 급증)",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w02_particle_deposition.html",
        "fallback_svg": "../../figures/w02_particle_curves.svg",
        "media_slot": "w02/w02_particle_deposition.mp4",
        "media_available": null
      },
      "worked_example": {
        "prompt": "결정형 유리규산(석영) 분진이 발생하는 주물공장에서 진폐증 예방 평가를 위해 개인시료를 채취하려 한다. 어떤 분립 기준과 채취기구를 써야 하며, 0.3 μm 초미세입자는 어떤 기전으로 폐포에 침착되는가?",
        "steps": [
          "표적 부위 확인: 유리규산 규폐증은 폐포(가스교환 부위) 침착이 핵심 → 호흡성 분진(d₅₀ = 4 μm) 선택",
          "분립 채취기구: 10 mm 나일론 사이클론(원심력으로 4 μm 초과 조대입자 제거) + PVC 여과지 조합",
          "초미세입자(<0.5 μm) 침착 기전: 관성·중력이 미미하므로 공기 분자 충돌에 의한 브라운 확산(Diffusion)이 지배"
        ],
        "verify_expr": "100 > 10 and 10 > 4"
      },
      "traps": [
        "50% 컷오프(절단입경) 숫자 순서: 흡입성 100 · 흉곽성 10 · 호흡성 4 μm (0.5 μm 이하의 폐포 침착 주 기전은 '확산'!)",
        "유리규산(석영) 규폐증 유발 입경은 기출에서 주로 '2~5 μm'(또는 0.5~5 μm)로 출제",
        "사이클론의 절단입경(d₅₀ = 50% 효율)과 임계입경(100% 제거)을 혼동하는 함정 주의"
      ],
      "week": 2,
      "chapter_title": "작업환경측정 I — 입자·시료채취·분석",
      "part": "Part I. 산업위생의 기초",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    },
    {
      "id": "w02_ppm_mgm3",
      "category": "농도·분석",
      "title": "ppm ↔ mg/m³ (24.45 · 24.1 · 24.04 · 22.4) · 1%=10,000 ppm · 보일-샤를",
      "question": "25℃에서 24.45 L였던 1몰 기체 풍선이 0℃나 고온 작업장으로 가면 농도 환산식은 어떻게 바뀔까?",
      "usage": "가스·증기 농도를 부피비(ppm, %)와 질량농도(mg/m³) 사이로 환산하고, 온도·압력 변화에 따른 유량·부피를 보정할 때",
      "mode": [
        "이해",
        "암기"
      ],
      "priority": 1,
      "source_tags": [
        "슬라이드",
        "교재",
        "quiz"
      ],
      "stats": {
        "unique_q": 24,
        "total_appearances": 41,
        "last_year": 2022
      },
      "cross_refs": [
        "w02_sorbent_breakthrough",
        "w02_loq_min_time",
        "w09_gas_continuity_reynolds"
      ],
      "formula_parts": [
        {
          "kind": "term",
          "text": "mg/m³",
          "term": "mgm3"
        },
        {
          "kind": "sym",
          "text": " = ppm × ("
        },
        {
          "kind": "term",
          "text": "MW",
          "term": "mw"
        },
        {
          "kind": "sym",
          "text": " / "
        },
        {
          "kind": "const",
          "text": "24.45",
          "term": "mv",
          "blank": "24.45"
        },
        {
          "kind": "sym",
          "text": ")"
        },
        {
          "kind": "sep",
          "text": "  ·  "
        },
        {
          "kind": "const",
          "text": "1% = 10,000 ppm",
          "term": "pct",
          "blank": "10,000"
        },
        {
          "kind": "sep",
          "text": "  ·  "
        },
        {
          "kind": "term",
          "text": "V₂ = V₁(P₁/P₂)(T₂/T₁)",
          "term": "bc"
        }
      ],
      "formula_terms": [
        {
          "term": "mv",
          "label": "기체 1몰 부피 Vm (25℃ 24.45 L)",
          "kind": "암기",
          "note": "1기압 기준: 25℃=24.45 L, 21℃=24.1 L, 20℃=24.04 L, 0℃(표준)=22.4 L"
        },
        {
          "term": "mw",
          "label": "분자량 MW (g/mol)",
          "kind": "이해",
          "note": "같은 ppm(분자 개수비)이라도 분자량이 클수록 질량농도(mg/m³)가 정비례해 커짐"
        },
        {
          "term": "pct",
          "label": "1% = 10,000 ppm",
          "kind": "암기",
          "note": "1% = 1/100 = 10,000 / 1,000,000 (10⁴ ppm). 0.01% = 100 ppm"
        },
        {
          "term": "bc",
          "label": "보일-샤를 유량·부피 보정",
          "kind": "이해",
          "note": "절대온도 K = 273 + t(℃) 대입! 온도↑ 부피 팽창, 압력↑ 부피 압축"
        }
      ],
      "variables": [
        {
          "sym": "ppm",
          "name": "부피 백만분율",
          "unit": "mL/m³",
          "warn": "가스·증기에만 적용! 입자상 분진(mg/m³)에는 ppm 환산 불가"
        },
        {
          "sym": "MW",
          "name": "분자량",
          "unit": "g/mol",
          "warn": "벤젠 78.1, 톨루엔 92.14, CO 28, 포름알데히드 30 등 대표값 익숙해지기"
        },
        {
          "sym": "Vm",
          "name": "1몰 기체 부피",
          "unit": "L/mol",
          "warn": "조건 온도가 25℃(24.45)인지 20℃(24.04)·21℃(24.1)·0℃(22.4)인지 반드시 확인"
        },
        {
          "sym": "T, P",
          "name": "절대온도, 압력",
          "unit": "K, mmHg(atm)",
          "warn": "섭씨(℃)를 그대로 넣는 실수 금지 — 반드시 273(+t)로 K 환산!"
        }
      ],
      "unit_check": "ppm(mL/m³) × [MW(g/mol) / Vm(L/mol)] = (10⁻³ L/m³) × (10³ mg/L · MW/Vm) = mg/m³",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w02_ppm_mgm3.html",
        "fallback_svg": "../../figures/w02_ppm_mgm3.svg",
        "media_slot": "w02/w02_ppm_mgm3.mp4",
        "media_available": null
      },
      "worked_example": {
        "prompt": "25℃, 1기압에서 ① 톨루엔(MW=92.14) 50 ppm은 몇 mg/m³인가? ② 벤젠(MW=78.1)을 0.1 L/min으로 2시간(12 L) 채취해 2.5 mg이 분석되었다면 몇 ppm인가? ③ 0.01%(v/v)는 몇 ppm인가?",
        "steps": [
          "① ppm → mg/m³ (25℃ Vm=24.45): 50 × (92.14 / 24.45) = 188.43 mg/m³",
          "② 벤젠 채취량 V = 0.1 L/min × 120 min = 12 L = 0.012 m³ → C = 2.5 / 0.012 = 208.33 mg/m³",
          "② mg/m³ → ppm: 208.33 × (24.45 / 78.1) = 65.22 ppm (약 65 ppm)",
          "③ % → ppm: 0.01% × 10,000 = 100 ppm"
        ],
        "verify_expr": "round(50 * 92.14 / 24.45, 2) == 188.43 and round((2.5 / 0.012) * 24.45 / 78.1, 2) == 65.22 and round(0.01 * 10000, 1) == 100.0"
      },
      "traps": [
        "분모·분자 뒤집힘 방지: MW가 분자이면 mg/m³(질량), 24.45가 분자이면 ppm(부피)!",
        "25℃(24.45)를 무조건 쓰다가 0℃(22.4)나 20℃(24.04)·21℃(24.1) 문제에서 오차 발생 주의",
        "보일-샤를 보정에서 섭씨(℃)에 273을 더하지 않으면 완전히 틀린 값이 나온다"
      ],
      "week": 2,
      "chapter_title": "작업환경측정 I — 입자·시료채취·분석",
      "part": "Part I. 산업위생의 기초",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    },
    {
      "id": "w02_sorbent_breakthrough",
      "category": "농도·분석",
      "title": "흡착관 파과 판정 (Wb/Wf ≥ 10%) · 공시료 차감 · 탈착효율(DE)",
      "question": "뒷층(50 mg)에서 앞층(100 mg)의 10% 이상이 검출되면 왜 시료를 믿을 수 없고, 탈착효율은 왜 나누어야 할까?",
      "usage": "활성탄관·실리카겔관으로 유기용제를 포집한 뒤 파과 여부를 판정하고, 공시료와 탈착효율(DE)·회수율을 보정해 실제 농도를 구할 때",
      "mode": [
        "이해",
        "암기"
      ],
      "priority": 1,
      "source_tags": [
        "슬라이드",
        "교재",
        "quiz"
      ],
      "stats": {
        "unique_q": 18,
        "total_appearances": 31,
        "last_year": 2021
      },
      "cross_refs": [
        "w02_ppm_mgm3",
        "w02_loq_min_time"
      ],
      "formula_parts": [
        {
          "kind": "term",
          "text": "파과: Wb / Wf",
          "term": "bt"
        },
        {
          "kind": "sym",
          "text": " ≥ "
        },
        {
          "kind": "const",
          "text": "10%",
          "term": "bt",
          "blank": "10"
        },
        {
          "kind": "sep",
          "text": "   ·   "
        },
        {
          "kind": "term",
          "text": "W_보정",
          "term": "de"
        },
        {
          "kind": "sym",
          "text": " = [ (Wf + Wb) − "
        },
        {
          "kind": "term",
          "text": "B",
          "term": "blank"
        },
        {
          "kind": "sym",
          "text": " ] / "
        },
        {
          "kind": "const",
          "text": "DE",
          "term": "de",
          "blank": "DE"
        }
      ],
      "formula_terms": [
        {
          "term": "bt",
          "label": "파과 판정 (Wb/Wf ≥ 10%)",
          "kind": "암기",
          "note": "표준 활성탄관: 앞층 100 mg(입구) · 뒷층 50 mg(출구). 뒷층량이 앞층의 10% 이상이면 파과(시료 손실 우려 → 재측정)"
        },
        {
          "term": "blank",
          "label": "공시료 차감 (− B)",
          "kind": "이해",
          "note": "채취 없이 동일하게 운반·분석한 공시료(Blank)의 배경값을 빼주어 순수 포집량만 산출"
        },
        {
          "term": "de",
          "label": "탈착효율 나누기 (÷ DE)",
          "kind": "이해",
          "note": "용매(CS₂ 등)로 95%만 빠져나왔다면 실제 흡착량은 분석값보다 크므로 0.95로 '나누어야' 복원됨"
        },
        {
          "term": "rec",
          "label": "회수율 보정 (÷ R)",
          "kind": "이해",
          "note": "전처리·추출 회수율 R도 탈착효율과 동일하게 분모로 나누어 손실분을 보정(권장 DE ≥ 75%)"
        }
      ],
      "variables": [
        {
          "sym": "Wf, Wb",
          "name": "앞층 · 뒷층 분석량",
          "unit": "mg (또는 μg)",
          "warn": "파과율 = Wb / Wf × 100%. (Wb/(Wf+Wb)와 혼동 주의; 10% 기준은 앞층 대비!)"
        },
        {
          "sym": "B",
          "name": "공시료 (Blank) 질량",
          "unit": "mg (또는 μg)",
          "warn": "반드시 DE로 나누기 전 또는 동일 기준으로 차감: (Wf+Wb−Bf−Bb)/DE"
        },
        {
          "sym": "DE",
          "name": "탈착효율 (Desorption Eff.)",
          "unit": "소수 (0~1)",
          "warn": "0.95를 곱하면 농도가 오히려 줄어드는 치명적 오답! 반드시 '나누기'!"
        }
      ],
      "unit_check": "C = [(Wf + Wb − B) / DE] / V  =  mg / m³",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w02_sorbent_breakthrough.html",
        "fallback_svg": "../../figures/w02_sorbent_breakthrough.svg",
        "media_slot": "w02/w02_sorbent_breakthrough.mp4",
        "media_available": null
      },
      "worked_example": {
        "prompt": "25℃, 1기압에서 공기 10 L로 벤젠(MW=78)을 표준 활성탄관에 채취하였다. 분석 결과 앞층 Wf=4.80 mg, 뒷층 Wb=0.20 mg, 공시료 B=0 mg, 탈착효율 DE=95%였다. 파과 여부를 판정하고 공기 중 벤젠 농도(ppm)를 구하시오.",
        "steps": [
          "파과 판정: Wb / Wf = 0.20 / 4.80 × 100 = 4.17% < 10% → 파과 없음 (앞층+뒷층 합산 5.00 mg 사용)",
          "탈착효율 보정(나누기!): W_실제 = (5.00 − 0) / 0.95 = 5.263 mg",
          "질량농도 및 ppm 환산: C = 5.263 / 0.01 m³ = 526.3 mg/m³ → 526.3 × (24.45 / 78) = 165.0 ppm"
        ],
        "verify_expr": "round(0.20 / 4.80 * 100, 2) == 4.17 and round((5.0 / 0.95) / 0.01 * 24.45 / 78, 1) == 165.0"
      },
      "traps": [
        "표준 활성탄관 충전량은 반드시 '앞층(입구) 100 mg, 뒷층(출구) 50 mg' (50/100 반대 선지 주의!)",
        "고온·고유량·고농도·고습도(극성 흡착제)일수록 파과가 빨리 일어난다 ('고온일수록 파과 어렵다'는 단골 오답)",
        "탈착효율(DE)과 회수율은 곱하지 말고 반드시 분모로 나눈다!"
      ],
      "week": 2,
      "chapter_title": "작업환경측정 I — 입자·시료채취·분석",
      "part": "Part I. 산업위생의 기초",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    },
    {
      "id": "w02_loq_min_time",
      "category": "농도·분석",
      "title": "최소 채취시간 t_min = LOQ/(C·Q) · LOD/LOQ · 비누거품미터 유량",
      "question": "분석기 저울 눈금(LOQ)이 겨우 움직일 만큼 모으려면 펌프를 최소 몇 분 켜야 하고, 유량은 비누막으로 어떻게 재나?",
      "usage": "정량한계(LOQ) 이상의 시료를 얻기 위한 최소 공기량·채취시간을 계산하고, 1차 표준기인 비누거품미터로 펌프 유량을 보정할 때",
      "mode": [
        "이해",
        "암기"
      ],
      "priority": 1,
      "source_tags": [
        "슬라이드",
        "교재",
        "quiz"
      ],
      "stats": {
        "unique_q": 19,
        "total_appearances": 33,
        "last_year": 2020
      },
      "cross_refs": [
        "w02_ppm_mgm3",
        "w02_sorbent_breakthrough"
      ],
      "formula_parts": [
        {
          "kind": "term",
          "text": "t_min",
          "term": "tmin"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "term",
          "text": "LOQ",
          "term": "loq"
        },
        {
          "kind": "sym",
          "text": " / ( C · Q )"
        },
        {
          "kind": "sep",
          "text": "  ·  "
        },
        {
          "kind": "const",
          "text": "LOD=3s, LOQ=10s",
          "term": "loq",
          "blank": "10s"
        },
        {
          "kind": "sep",
          "text": "  ·  "
        },
        {
          "kind": "term",
          "text": "Q = V/t = πr²h/t",
          "term": "soap"
        }
      ],
      "formula_terms": [
        {
          "term": "tmin",
          "label": "최소 채취시간 t_min = LOQ / (C·Q)",
          "kind": "이해",
          "note": "최소 공기량 V_min = LOQ / C를 채취유량 Q로 나누면 최소 채취시간(분)이 나옴"
        },
        {
          "term": "loq",
          "label": "LOD = 3s · LOQ = 10s (≈ 3~3.3 LOD)",
          "kind": "암기",
          "note": "LOD는 공시료 표준편차의 3배(검출 가능), LOQ는 10배 또는 LOD의 3~3.3배(신뢰 정량)"
        },
        {
          "term": "soap",
          "label": "비누거품미터 Q = V/t = πr²h/t",
          "kind": "이해",
          "note": "1차 표준기(직접 부피·시간 측정). 원통 반지름 r(내경/2!)과 이동거리 h로 부피 산출 후 ×60으로 L/min 환산"
        }
      ],
      "variables": [
        {
          "sym": "LOQ",
          "name": "정량한계",
          "unit": "mg (또는 μg)",
          "warn": "C 단위(mg/m³ vs mg/L)와 질량 단위(mg vs μg)를 반드시 맞춰야 함!"
        },
        {
          "sym": "C",
          "name": "추정 농도 (또는 OEL×0.1)",
          "unit": "mg/L (= mg/m³ ÷ 1000)",
          "warn": "'노출기준의 10%까지 측정' 조건이면 C에 반드시 ×0.1 적용!"
        },
        {
          "sym": "Q",
          "name": "채취 유량",
          "unit": "L/min",
          "warn": "비누거품미터가 초(s)로 주어지면 L/min 환산 시 ×60, mL→L은 ÷1000"
        },
        {
          "sym": "r, h",
          "name": "원통 반지름, 거품 이동거리",
          "unit": "cm",
          "warn": "내경(D)이 주어지면 r = D/2! cm³ = mL이므로 L 환산 시 ÷1,000"
        }
      ],
      "unit_check": "t_min = mg / [(mg/L) · (L/min)] = min  ·  Q = (cm²·cm / 1000) / (s / 60) = L/min",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w02_loq_min_time.html",
        "fallback_svg": "../../figures/w02_loq_min_time.svg",
        "media_slot": "w02/w02_loq_min_time.mp4",
        "media_available": null
      },
      "worked_example": {
        "prompt": "① 25℃에서 톨루엔(MW=92) 추정농도 50 ppm, GC 정량한계 LOQ=0.5 mg, 유량 Q=0.2 L/min일 때 최소 채취시간(분)은? ② 내경 4 cm 원통형 비누거품미터에서 거품막이 30 cm를 10초에 통과할 때 유량(L/min)은?",
        "steps": [
          "① 톨루엔 질량농도: C = 50 × 92 / 24.45 = 188.14 mg/m³ = 0.18814 mg/L",
          "① 최소 채취시간: t_min = 0.5 mg / (0.18814 mg/L × 0.2 L/min) = 13.29 ≈ 13.3 min",
          "② 비누거품미터 부피: r = 4/2 = 2 cm → V = π × 2² × 30 = 377.0 cm³ = 0.377 L",
          "② 유량 환산: Q = 0.377 L / (10 / 60 min) = 2.26 L/min (약 2.3 L/min)"
        ],
        "verify_expr": "round(0.5 / ((50 * 92 / 24.45 / 1000) * 0.2), 1) == 13.3 and round((3.14159265 * 2**2 * 30 / 1000) / (10 / 60), 2) == 2.26"
      },
      "traps": [
        "문제에 '노출기준의 10%까지 측정' 문구가 있으면 추정농도를 OEL×0.1로 낮추어 계산 → 최소 시간이 10배 길어짐!",
        "mg/m³와 L/min을 그대로 곱하면 1,000배 오류! 1 m³ = 1,000 L 단위를 통일할 것",
        "원통형 비누거품미터에서 '내경 4 cm'를 반지름 r로 그대로 넣으면 면적이 4배 커지는 함정!"
      ],
      "week": 2,
      "chapter_title": "작업환경측정 I — 입자·시료채취·분석",
      "part": "Part I. 산업위생의 기초",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    },
    {
      "id": "w02_series_fick_error",
      "category": "농도·분석",
      "title": "직렬 포집효율 1−(1−η₁)(1−η₂) · 수동식 Fick 확산 · 누적오차 √(ΣEᵢ²)",
      "question": "90% 임핀저 2개를 직렬로 묶으면 180%가 아니라 왜 99%이고, 여러 오차는 왜 그냥 더하지 않고 제곱합의 제곱근을 구할까?",
      "usage": "2단 직렬 포집기(임핀저·집진기)의 총효율, 수동식 확산포집기(Fick 법칙)의 채취율, 측정 단계별 독립 오차의 누적오차를 계산할 때",
      "mode": [
        "이해",
        "암기"
      ],
      "priority": 1,
      "source_tags": [
        "슬라이드",
        "교재",
        "quiz"
      ],
      "stats": {
        "unique_q": 17,
        "total_appearances": 30,
        "last_year": 2022
      },
      "cross_refs": [
        "w02_sorbent_breakthrough",
        "w03_sae_ucl_lcl"
      ],
      "formula_parts": [
        {
          "kind": "term",
          "text": "η_총",
          "term": "series"
        },
        {
          "kind": "sym",
          "text": " = 1 − (1−η₁)(1−η₂)"
        },
        {
          "kind": "sep",
          "text": "  ·  "
        },
        {
          "kind": "term",
          "text": "Qe = D·A / L",
          "term": "fick"
        },
        {
          "kind": "sep",
          "text": "  ·  "
        },
        {
          "kind": "term",
          "text": "E_총",
          "term": "err"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "const",
          "text": "√(ΣEᵢ²)",
          "term": "err",
          "blank": "√(ΣEᵢ²)"
        }
      ],
      "formula_terms": [
        {
          "term": "series",
          "label": "직렬 포집효율 = 1 − 통과율 곱",
          "kind": "이해",
          "note": "1단에서 놓친 비율(1−η₁) 중 다시 2단에서 놓치는 비율(1−η₂)을 곱한 것이 최종 통과율!"
        },
        {
          "term": "fick",
          "label": "Fick 제1법칙 (수동식 Qe = DA/L)",
          "kind": "이해",
          "note": "펌프 없이 농도 기울기로 확산 포집: 포집량 M = (DA/L)·(C−C₀)·t. 확산계수 D, 면적 A 비례, 거리 L 반비례"
        },
        {
          "term": "err",
          "label": "누적오차 (오차전파 √ΣEᵢ²)",
          "kind": "암기",
          "note": "유량·시간·회수율·분석 오차가 서로 독립이면 단순합이 아니라 피타고라스 제곱합의 제곱근!"
        }
      ],
      "variables": [
        {
          "sym": "η₁, η₂",
          "name": "1단 · 2단 포집효율",
          "unit": "소수 (0~1)",
          "warn": "반드시 %를 소수(0.90)로 바꾼 뒤 통과율 (1−η)을 곱해야 함"
        },
        {
          "sym": "D, A, L",
          "name": "확산계수, 개구면적, 확산거리",
          "unit": "cm²/s, cm², cm",
          "warn": "기류가 너무 정체되면 표면 농도가 떨어지는 '결핍현상(Starvation)' 발생!"
        },
        {
          "sym": "Eᵢ",
          "name": "단계별 상대오차",
          "unit": "%",
          "warn": "단순 합산(E₁+E₂+…)은 과대평가 오답! 가장 큰 단일 오차가 전체를 지배"
        }
      ],
      "unit_check": "Qe = (cm²/s)·cm² / cm = cm³/s (×60 → mL/min)  ·  √(%²) = %",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w02_series_fick_error.html",
        "fallback_svg": "../../figures/w02_series_fick_error.svg",
        "media_slot": "w02/w02_series_fick_error.mp4",
        "media_available": null
      },
      "worked_example": {
        "prompt": "① 포집효율 90%인 임핀저 2개를 직렬 연결할 때 총효율은? ② 확산계수 D=0.08 cm²/s, 개구면적 A=5 cm², 확산경로 L=1 cm인 수동식 채취기의 채취속도 Qe(mL/min)는? ③ 유량 15%, 시간 3%, 회수율 5%, 분석 9% 오차의 누적오차(%)는?",
        "steps": [
          "① 직렬 총효율: 통과율 = (1−0.9)(1−0.9) = 0.01 → η_총 = 1 − 0.01 = 0.99 (99.0%)",
          "② 수동식 Fick 채취율: Qe = (0.08 × 5) / 1 = 0.40 cm³/s × 60 = 24.0 mL/min",
          "③ 누적오차(제곱합의 제곱근): √(15² + 3² + 5² + 9²) = √(225 + 9 + 25 + 81) = √340 = 18.44% (단순합 32%보다 훨씬 작음!)"
        ],
        "verify_expr": "round((1 - (1 - 0.9) * (1 - 0.9)) * 100, 1) == 99.0 and round((0.08 * 5 / 1) * 60, 1) == 24.0 and round(sqrt(15**2 + 3**2 + 5**2 + 9**2), 1) == 18.4"
      },
      "traps": [
        "누적오차에서 15+3+5+9 = 32%로 단순 더하기 하면 무조건 오답! 반드시 √(ΣEᵢ²)",
        "2단 직렬 문제에서 1단(70%)과 총효율(98.5%)을 주고 2단 효율을 역산하는 변형 빈출: (1−0.7)(1−η₂)=0.015 → η₂=95%",
        "수동식 시료채취기에서 기류가 0에 가까우면 표면 농도가 고갈되는 '결핍현상(Starvation)'이 생겨 저평가된다"
      ],
      "week": 2,
      "chapter_title": "작업환경측정 I — 입자·시료채취·분석",
      "part": "Part I. 산업위생의 기초",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    },
    {
      "id": "w02_eff_sg_vhr_beer",
      "category": "농도·분석",
      "title": "[quiz] 오염공기 유효비중 · 증기위험지수(VHR) · Beer-Lambert 흡광도 · 희석배수",
      "question": "증기비중 2.0인 아세톤이 10,000 ppm일 때 공기가 정말 바닥에 가라앉을까? 그리고 빛이 50% 흡수되면 흡광도는 왜 0.30일까?",
      "usage": "기출 전용 고득점 계산 4종(오염공기 유효비중, 포화증기농도·VHR, 흡광도 A=−log T, 여과지 추출·희석배수)을 한 번에 정복할 때",
      "mode": [
        "암기",
        "이해"
      ],
      "priority": 2,
      "source_tags": [
        "quiz"
      ],
      "stats": {
        "unique_q": 21,
        "total_appearances": 36,
        "last_year": 2021
      },
      "cross_refs": [
        "w02_ppm_mgm3",
        "w02_sorbent_breakthrough",
        "w09_five_ventilation_decay"
      ],
      "formula_parts": [
        {
          "kind": "term",
          "text": "SG_eff",
          "term": "effsg"
        },
        {
          "kind": "sym",
          "text": " = (1−C_v) + C_v·SG"
        },
        {
          "kind": "sep",
          "text": "  ·  "
        },
        {
          "kind": "term",
          "text": "VHR",
          "term": "vhr"
        },
        {
          "kind": "sym",
          "text": " = (Pv/"
        },
        {
          "kind": "const",
          "text": "760",
          "term": "vhr",
          "blank": "760"
        },
        {
          "kind": "sym",
          "text": "×10⁶) / TLV"
        },
        {
          "kind": "sep",
          "text": "  ·  "
        },
        {
          "kind": "term",
          "text": "A = −log₁₀(T)",
          "term": "beer"
        }
      ],
      "formula_terms": [
        {
          "term": "effsg",
          "label": "오염공기 유효비중 (SG_eff)",
          "kind": "이해",
          "note": "공기(1−C_v, 비중 1) + 증기(C_v, 비중 SG)의 부피 가중평균. 10,000 ppm(=1%)이어도 비중은 1.01에 불과!"
        },
        {
          "term": "vhr",
          "label": "포화증기농도 & VHR",
          "kind": "암기",
          "note": "포화농도 C_sat = (Pv / 760) × 10⁶ ppm. 증기위험지수 VHR = C_sat / TLV (휘발성 대비 독성 위험도)"
        },
        {
          "term": "beer",
          "label": "Beer-Lambert 법칙 (A = −log T = εbc)",
          "kind": "암기",
          "note": "투과율 T = I/I₀ = 1 − 흡수율. 50% 흡수(T=0.5) → A=0.301, 90% 흡수(T=0.1) → A=1.0"
        },
        {
          "term": "dil",
          "label": "추출·희석배수 보정",
          "kind": "이해",
          "note": "총질량 = C_분석 × V_추출 × (V_최종 / V_분취). 분취 후 희석했으므로 희석배수를 '곱해' 원시료 질량 복원!"
        }
      ],
      "variables": [
        {
          "sym": "C_v",
          "name": "증기 부피분율",
          "unit": "소수 (ppm ÷ 10⁶)",
          "warn": "10,000 ppm = 1% = 0.01. ppm 숫자를 그대로 넣지 않도록 10⁶으로 나눌 것!"
        },
        {
          "sym": "Pv",
          "name": "포화증기압",
          "unit": "mmHg",
          "warn": "1기압 = 760 mmHg. VHR이 클수록 같은 조건에서 증발에 의한 노출 위험이 높음"
        },
        {
          "sym": "T, A",
          "name": "투과율, 흡광도",
          "unit": "소수, 무차원",
          "warn": "문제가 '흡수율 90%'를 주면 투과율 T = 1 − 0.90 = 0.10을 대입! (0.90 대입 함정)"
        },
        {
          "sym": "DF",
          "name": "희석배수 (V_최종/V_분취)",
          "unit": "배",
          "warn": "예: 100 mL 추출액 중 7.5 mL를 취해 250 mL로 희석 → DF = 250 / 7.5 = 33.33배"
        }
      ],
      "unit_check": "VHR = ppm / ppm = 무차원  ·  A = −log₁₀(I/I₀) = 무차원  ·  (mg/L × L × 배) / m³ = mg/m³",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w02_eff_sg_vhr_beer.html",
        "fallback_svg": "../../figures/w02_eff_sg_vhr_beer.svg",
        "media_slot": "w02/w02_eff_sg_vhr_beer.mp4",
        "media_available": null
      },
      "worked_example": {
        "prompt": "① 아세톤(증기비중 2.0) 10,000 ppm의 유효비중은? ② 헥산(Pv=120 mmHg, OEL=500 ppm)의 VHR은? ③ 단색광 50% 흡수 시 흡광도 A는? ④ 납을 1.1 m³/min×90분 채취 후 100 mL 추출, 7.5 mL→250 mL 희석 분석값이 9.80 mg/L일 때 공기 중 농도(mg/m³)는?",
        "steps": [
          "① 유효비중: C_v = 10,000 / 10⁶ = 0.01 → SG_eff = 0.99×1.0 + 0.01×2.0 = 1.01",
          "② 포화농도 & VHR: C_sat = (120 / 760) × 10⁶ = 157,895 ppm → VHR = 157,895 / 500 = 315.8 ≈ 316",
          "③ Beer-Lambert 흡광도: 50% 흡수 → 투과율 T = 0.50 → A = −log₁₀(0.50) = 0.301 ≈ 0.30",
          "④ 추출·희석 역산: 총질량 = 9.80 mg/L × 0.1 L × (250/7.5) = 32.67 mg, 공기량 = 1.1×90 = 99 m³ → C = 32.67/99 = 0.33 mg/m³"
        ],
        "verify_expr": "round(0.99 * 1.0 + 0.01 * 2.0, 2) == 1.01 and round((120 / 760 * 1000000) / 500, 0) == 316 and round(-log10(0.5), 2) == 0.3 and round((9.80 * 0.1 * (250 / 7.5)) / (1.1 * 90), 2) == 0.33"
      },
      "traps": [
        "유효비중: 작업장 농도(수십~수만 ppm)에서는 혼합공기 비중이 거의 1.00~1.02이므로 무거운 용제 증기도 바닥에 깔리지 않고 공기와 함께 움직인다!",
        "Beer-Lambert에서 '90% 흡수'면 T=0.1(A=1.0), '50% 흡수'면 T=0.5(A=0.301) — 흡수율과 투과율(T=1−흡수율) 구분 필수",
        "희석배수(250/7.5)를 곱하지 않거나, 100 mL를 0.1 L로 바꾸지 않으면 10~1,000배 틀린다"
      ],
      "week": 2,
      "chapter_title": "작업환경측정 I — 입자·시료채취·분석",
      "part": "Part I. 산업위생의 기초",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    },
    {
      "id": "w03_twa_denominator",
      "category": "노출·통계",
      "title": "8시간 시간가중평균농도 (TWA의 분모 8) · STEL 15분",
      "question": "하루 중 딱 3시간만 120 ppm에 노출됐다면, TWA는 120 ppm일까 45 ppm일까?",
      "usage": "하루 8시간 근무 동안 구간별로 변하는 노출농도를 8시간 시간가중평균농도(TWA)로 환산해 노출기준 초과 여부를 판정할 때",
      "mode": [
        "암기",
        "이해"
      ],
      "priority": 1,
      "source_tags": [
        "슬라이드",
        "교재",
        "quiz"
      ],
      "stats": {
        "unique_q": 23,
        "total_appearances": 36,
        "last_year": 2022
      },
      "cross_refs": [
        "w06_noise_dose",
        "w03_brief_scala",
        "w03_mixture_ei"
      ],
      "formula_parts": [
        {
          "kind": "term",
          "text": "TWA₈",
          "term": "twa"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "term",
              "text": "C₁T₁ + C₂T₂ + ⋯ + CₙTₙ",
              "term": "ct"
            }
          ],
          "den": [
            {
              "kind": "const",
              "text": "8",
              "term": "denom8",
              "blank": "8"
            }
          ]
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "STEL (C₁₅)",
          "term": "stel"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "term",
              "text": "∑ Cᵢ Δtᵢ",
              "term": "stel"
            }
          ],
          "den": [
            {
              "kind": "const",
              "text": "15",
              "term": "stel",
              "blank": "15"
            }
          ]
        }
      ],
      "formula_terms": [
        {
          "term": "ct",
          "label": "∑(Cᵢ × Tᵢ) 노출 면적",
          "kind": "이해",
          "note": "각 작업 구간의 농도×시간 직사각형 면적을 모두 합한 하루 총 노출량"
        },
        {
          "term": "denom8",
          "label": "분모 = 상수 8 (고정!)",
          "kind": "암기",
          "note": "실제 측정시간 합(∑Tᵢ)이 아니라 1일 기준 8시간으로 나누어 8칸에 고르게 편다"
        },
        {
          "term": "twa",
          "label": "8시간 TWA 환산값",
          "kind": "이해",
          "note": "하루 총 노출 직사각형을 8시간 칸에 평탄화했을 때의 평균 높이"
        },
        {
          "term": "stel",
          "label": "STEL 15분 평균",
          "kind": "암기",
          "note": "1회 15분 미만 · 1일 4회 이하 · 노출 간격 60분 이상 조건 충족"
        }
      ],
      "variables": [
        {
          "sym": "Cᵢ",
          "name": "구간 측정농도",
          "unit": "ppm 또는 mg/m³",
          "warn": "비노출 구간은 C=0으로 자동 반영되므로 분자에 0을 더하고 분모는 8 유지"
        },
        {
          "sym": "Tᵢ",
          "name": "구간 노출시간",
          "unit": "hr",
          "warn": "작업이 3시간뿐이어도 분모에 3을 넣으면 오답! (단, 8시간 초과 연장근무는 Brief & Scala 보정)"
        },
        {
          "sym": "8",
          "name": "기준 근무시간 상수",
          "unit": "hr",
          "warn": "고용노동부 고시 제2조: TWA 환산값의 분모는 상수 8 고정"
        }
      ],
      "unit_check": "(ppm × hr) / hr = ppm  (또는 mg/m³)",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w03_twa_denominator.html",
        "fallback_svg": "../../figures/w03_twa_denominator.svg",
        "media_slot": "w03/w03_twa_denominator.mp4",
        "media_available": null
      },
      "worked_example": {
        "prompt": "톨루엔(TWA 50 ppm, STEL 150 ppm)을 하루 중 3시간만 120 ppm으로 노출되고 나머지 5시간은 0 ppm인 작업자의 8시간 TWA는?",
        "steps": [
          "노출 면적(분자) 합산: C₁T₁ + C₂T₂ = (120 × 3) + (0 × 5) = 360 ppm·hr",
          "상수 8로 평탄화(분모 8 고정): TWA = 360 / 8 = 45.0 ppm",
          "판정: 45.0 ppm ≤ 50 ppm(TWA 기준) → 8시간 TWA는 적합 (단, 3시간 연속 120 ppm이므로 STEL 15분 기준 별도 주의!)"
        ],
        "verify_expr": "round((120 * 3 + 0 * 5) / 8, 1) == 45.0"
      },
      "traps": [
        "가장 흔한 실수: 3시간만 측정했다고 분모를 3으로 나누어 120 ppm이라고 답함 → 분모는 무조건 8 (45 ppm)",
        "STEL 3대 조건(15분 미만 · 1일 4회 이하 · 간격 60분 이상)과 Excursion Limit(TWA 3배 초과 30분 미만 · 5배 절대 초과 금지) 구분",
        "단, 6시간 미만만 측정했는데 나머지 2시간도 같은 농도로 계속 노출되는 작업이라면 '6시간 이상 연속 측정' 원칙을 먼저 확인"
      ],
      "week": 3,
      "chapter_title": "작업환경측정 II — 노출기준과 통계 판정",
      "part": "Part I. 산업위생의 기초",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    },
    {
      "id": "w03_brief_scala_osha",
      "category": "노출·통계",
      "title": "연장근무 노출기준 보정 (Brief & Scala vs OSHA)",
      "question": "하루 10시간 일하면 8시간 기준 TLV를 80%(8/10)로만 줄이면 될까, 아니면 70%까지 더 줄여야 할까?",
      "usage": "1일 8시간을 초과하는 연장근무 시 체내 축적 증가와 회복시간 감소를 함께 반영해 TLV-TWA를 하향 보정할 때",
      "mode": [
        "암기",
        "이해"
      ],
      "priority": 1,
      "source_tags": [
        "슬라이드",
        "교재",
        "quiz"
      ],
      "stats": {
        "unique_q": 18,
        "total_appearances": 29,
        "last_year": 2021
      },
      "cross_refs": [
        "w03_twa_denominator",
        "w03_mixture_ei_tlvmix",
        "w06_noise_dose"
      ],
      "formula_parts": [
        {
          "kind": "term",
          "text": "RF",
          "term": "rf_bs"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "const",
              "text": "8",
              "term": "work_ratio",
              "blank": "8"
            }
          ],
          "den": [
            {
              "kind": "term",
              "text": "h",
              "term": "work_ratio"
            }
          ]
        },
        {
          "kind": "sym",
          "text": " × "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "const",
              "text": "24",
              "term": "rec_ratio",
              "blank": "24"
            },
            {
              "kind": "sym",
              "text": " − "
            },
            {
              "kind": "term",
              "text": "h",
              "term": "rec_ratio"
            }
          ],
          "den": [
            {
              "kind": "const",
              "text": "16",
              "term": "rec_ratio",
              "blank": "16"
            }
          ]
        },
        {
          "kind": "sep",
          "text": "   vs   "
        },
        {
          "kind": "term",
          "text": "RF_OSHA",
          "term": "rf_osha"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "const",
              "text": "8",
              "term": "rf_osha",
              "blank": "8"
            }
          ],
          "den": [
            {
              "kind": "term",
              "text": "h",
              "term": "rf_osha"
            }
          ]
        }
      ],
      "formula_terms": [
        {
          "term": "rf_bs",
          "label": "Brief & Scala 감소계수 (RF)",
          "kind": "이해",
          "note": "보정 TLV = TLV × RF. 노출시간 증가와 회복시간 감소를 동시에 이중 보정하므로 가장 보수적(엄격)"
        },
        {
          "term": "work_ratio",
          "label": "8 / h (노출시간 보정)",
          "kind": "암기",
          "note": "하루 작업시간이 8시간에서 h시간으로 늘어난 비율만큼 허용농도를 줄이는 1차 보정"
        },
        {
          "term": "rec_ratio",
          "label": "(24 − h) / 16 (회복시간 보정)",
          "kind": "암기",
          "note": "비노출 회복시간이 16시간에서 (24−h)시간으로 깎인 비율을 추가로 곱해 체내 축적 방지"
        },
        {
          "term": "rf_osha",
          "label": "OSHA 단순 보정 (8 / h)",
          "kind": "이해",
          "note": "회복시간 감소항 없이 8/h만 곱해 총 노출량(C×h)만 일정하게 유지 → Brief & Scala보다 항상 완만(높은 값)"
        }
      ],
      "variables": [
        {
          "sym": "RF",
          "name": "감소계수 (Reduction Factor)",
          "unit": "무차원",
          "warn": "h = 10 hr일 때 Brief & Scala = 0.70, OSHA = 0.80 (차이 0.10 × TLV)"
        },
        {
          "sym": "h",
          "name": "1일 연장 작업시간",
          "unit": "hr",
          "warn": "8시간 초과 시 적용(8 < h < 24). 주간 보정은 (40/h_w) × ((168−h_w)/128)"
        },
        {
          "sym": "24 − h",
          "name": "1일 비노출 회복시간",
          "unit": "hr",
          "warn": "표준 8시간 근무 시 회복시간은 16시간 → h가 늘면 분자가 줄어들어 이중 감소!"
        },
        {
          "sym": "TLV_adj",
          "name": "보정된 노출기준",
          "unit": "ppm 또는 mg/m³",
          "warn": "C(최고노출기준)와 STEL, 단순 자극성 물질에는 연장근무 보정을 적용하지 않음"
        }
      ],
      "unit_check": "ppm × (hr/hr) × (hr/hr) = ppm  (RF는 무차원 비율)",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w03_brief_scala_osha.html",
        "fallback_svg": "../../figures/w03_brief_scala_osha.svg",
        "media_slot": "w03/w03_brief_scala_osha.mp4",
        "media_available": null
      },
      "worked_example": {
        "prompt": "Diethyl ketone(TLV = 200 ppm)을 사용하는 근로자의 작업시간이 1일 9시간일 때, OSHA 보정법과 Brief & Scala 보정법으로 각각 보정한 허용기준과 두 값의 차이는?",
        "steps": [
          "OSHA 단순 보정: TLV_OSHA = 200 × (8 / 9) = 177.78 ppm",
          "Brief & Scala 이중 보정: RF = (8 / 9) × ((24 − 9) / 16) = (8 / 9) × (15 / 16) = 5 / 6 = 0.8333 → TLV_BS = 200 × 0.8333 = 166.67 ppm",
          "두 보정치의 차이: 177.78 − 166.67 = 11.11 ppm (Brief & Scala가 회복시간 1시간 감소를 반영해 더 엄격)"
        ],
        "verify_expr": "round(200 * (8 / 9) - 200 * (8 / 9) * ((24 - 9) / 16), 2) == 11.11"
      },
      "traps": [
        "10시간 근무는 기출 최빈출 숫자: OSHA RF = 8/10 = 0.80, Brief & Scala RF = (8/10)×(14/16) = 0.70, 차이는 정확히 TLV의 10%",
        "주간(weekly) 연장근무 Brief & Scala 보정식은 RF = (40 / h) × ((168 − h) / 128) — 일간(8, 24, 16)과 혼동 주의",
        "OSHA 모델은 만성 전신독성 물질(축적성)에만 보정을 권장하며, 천장값(TLV-C)이나 급성 자극성 가스에는 보정하지 않는다"
      ],
      "week": 3,
      "chapter_title": "작업환경측정 II — 노출기준과 통계 판정",
      "part": "Part I. 산업위생의 기초",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    },
    {
      "id": "w03_mixture_ei_tlvmix",
      "category": "노출·통계",
      "title": "혼합물 노출지수 (EI) · 독립작용 · TLV_mix · 허용상한 역산",
      "question": "물질 A가 기준의 50%, B가 60%라면 각각은 기준 미만인데 왜 작업장은 '초과' 판정을 받을까?",
      "usage": "2종 이상의 유해물질이 동시 존재할 때 상가작용(EI ≤ 1)·독립작용(max Cᵢ/Tᵢ > 1) 판정, 혼합물 노출기준(TLV_mix) 산출 및 나머지 성분의 허용상한을 역산할 때",
      "mode": [
        "암기",
        "이해"
      ],
      "priority": 1,
      "source_tags": [
        "슬라이드",
        "교재",
        "quiz"
      ],
      "stats": {
        "unique_q": 26,
        "total_appearances": 41,
        "last_year": 2022
      },
      "cross_refs": [
        "w03_twa_denominator",
        "w04_clearance_interactions",
        "w09_five_ventilation_decay"
      ],
      "formula_parts": [
        {
          "kind": "term",
          "text": "EI",
          "term": "ei"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "term",
              "text": "C₁",
              "term": "ratio"
            }
          ],
          "den": [
            {
              "kind": "term",
              "text": "T₁",
              "term": "ratio"
            }
          ]
        },
        {
          "kind": "sym",
          "text": " + "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "term",
              "text": "C₂",
              "term": "ratio"
            }
          ],
          "den": [
            {
              "kind": "term",
              "text": "T₂",
              "term": "ratio"
            }
          ]
        },
        {
          "kind": "sym",
          "text": " + ⋯ ≤ "
        },
        {
          "kind": "const",
          "text": "1",
          "term": "limit1",
          "blank": "1"
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "TLV_mix",
          "term": "tlvmix"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "const",
              "text": "1",
              "term": "weight",
              "blank": "1"
            }
          ],
          "den": [
            {
              "kind": "term",
              "text": "∑ (fᵢ / Tᵢ)",
              "term": "weight"
            }
          ]
        }
      ],
      "formula_terms": [
        {
          "term": "ei",
          "label": "EI (혼합물 노출지수)",
          "kind": "이해",
          "note": "상가작용 시 각 성분의 기준 대비 비율(Cᵢ/Tᵢ)을 모두 한 비커에 합산해 1.0 초과 여부로 판정"
        },
        {
          "term": "ratio",
          "label": "Cᵢ / Tᵢ (개별 노출비)",
          "kind": "이해",
          "note": "독립작용이면 합산하지 않고 개별 Cᵢ/Tᵢ 중 최댓값(max)이 1을 넘는지 각각 독립 판정"
        },
        {
          "term": "limit1",
          "label": "기준 상한 = 1.0",
          "kind": "암기",
          "note": "EI > 1이면 초과! 남은 한 성분의 최대 허용농도 역산: Cₙ,max = (1 − ∑ Cᵢ/Tᵢ) × Tₙ"
        },
        {
          "term": "tlvmix",
          "label": "TLV_mix (혼합물 허용농도)",
          "kind": "이해",
          "note": "농도가 주어지면 ∑Cᵢ / ∑(Cᵢ/Tᵢ) = ∑Cᵢ / EI, 액체 중량분율 fᵢ가 주어지면 1 / ∑(fᵢ/Tᵢ)"
        },
        {
          "term": "weight",
          "label": "fᵢ / Tᵢ (중량분율 조화평균)",
          "kind": "암기",
          "note": "액체 용제 중량비(fᵢ, 합=1)가 그대로 증발할 때 사용. 단위(mg/m³) 통일 필수!"
        }
      ],
      "variables": [
        {
          "sym": "Cᵢ",
          "name": "성분 i의 측정농도",
          "unit": "ppm 또는 mg/m³",
          "warn": "각 성분의 Cᵢ와 Tᵢ는 반드시 같은 단위로 맞춘 뒤 나눠야 한다"
        },
        {
          "sym": "Tᵢ",
          "name": "성분 i의 노출기준 (TLV)",
          "unit": "ppm 또는 mg/m³",
          "warn": "액체 중량분율 식 1/∑(fᵢ/Tᵢ)에서 Tᵢ는 반드시 질량농도(mg/m³)를 사용!"
        },
        {
          "sym": "fᵢ",
          "name": "성분 i의 중량분율",
          "unit": "무차원 (∑fᵢ = 1)",
          "warn": "30%이면 0.30 대입. 백분율(30)로 대입하면 분자를 100으로 써야 함"
        },
        {
          "sym": "Cₙ,max",
          "name": "잔여 성분 허용 상한",
          "unit": "ppm 또는 mg/m³",
          "warn": "이미 다른 성분 합이 1 이상이면 잔여 여유는 0(추가 노출 불가)"
        }
      ],
      "unit_check": "EI = (ppm/ppm) = 무차원  |  TLV_mix = 1 / (1 / (mg/m³)) = mg/m³",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w03_mixture_ei_tlvmix.html",
        "fallback_svg": "../../figures/w03_mixture_ei_tlvmix.svg",
        "media_slot": "w03/w03_mixture_ei_tlvmix.mp4",
        "media_available": null
      },
      "worked_example": {
        "prompt": "① MEK 50 ppm(TLV 200), TCE 25 ppm(TLV 50), Xylene 30 ppm(TLV 100)의 상가 노출지수(EI)와 Xylene 허용 상한(C₃,max)은? ② A 30%(TLV 1200 mg/m³), B 30%(1400), C 40%(1600) 중량비 혼합용제의 TLV_mix는?",
        "steps": [
          "상가작용 노출지수: EI = (50/200) + (25/50) + (30/100) = 0.25 + 0.50 + 0.30 = 1.05 > 1.0 → 노출기준 초과!",
          "Xylene 허용 상한 역산: MEK+TCE = 0.75이므로 남은 여유는 1 − 0.75 = 0.25 → C₃,max = 0.25 × 100 = 25.0 ppm",
          "중량분율 TLV_mix: 1 / (0.30/1200 + 0.30/1400 + 0.40/1600) = 1 / (0.00025 + 0.0002143 + 0.00025) = 1 / 0.0007143 ≈ 1,400 mg/m³"
        ],
        "verify_expr": "round(50/200 + 25/50 + 30/100, 2) == 1.05 and round((1 - 50/200 - 25/50) * 100, 1) == 25.0 and round(1 / (0.3/1200 + 0.3/1400 + 0.4/1600), 0) == 1400"
      },
      "traps": [
        "문제에 특별한 언급이 없으면 혼합물은 '상가작용(합산)'을 기본 가정으로 적용한다(표적장기가 명백히 다를 때만 독립작용)",
        "중량분율 공식 1/∑(fᵢ/Tᵢ)에 ppm을 바로 넣으면 오답! 중량비(%)는 질량 기준이므로 TLV를 mg/m³로 맞춰야 한다",
        "농도합 TLV_mix = (C₁+C₂+C₃) / (C₁/T₁ + C₂/T₂ + C₃/T₃) = (∑Cᵢ)/EI 로 기억하면 별도 암기가 필요 없다"
      ],
      "week": 3,
      "chapter_title": "작업환경측정 II — 노출기준과 통계 판정",
      "part": "Part I. 산업위생의 기초",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    },
    {
      "id": "w03_sae_ucl_lcl",
      "category": "노출·통계",
      "title": "표준화 농도 (Y) · 오차 (SAE) · 신뢰한계 (UCL / LCL) 3구간 판정",
      "question": "측정값이 노출기준의 1.08배(Y = 1.08)인데, 왜 '확실 초과'가 아니라 '초과 가능성'으로 판정될까?",
      "usage": "시료채취 및 분석오차(SAE)를 반영해 95% 신뢰상한(UCL)과 신뢰하한(LCL)을 구하고 미초과·초과가능성·초과 3구간을 판정할 때",
      "mode": [
        "암기",
        "이해"
      ],
      "priority": 1,
      "source_tags": [
        "슬라이드",
        "교재",
        "quiz"
      ],
      "stats": {
        "unique_q": 14,
        "total_appearances": 20,
        "last_year": 2019
      },
      "cross_refs": [
        "w03_twa_denominator",
        "w03_lognormal_x95",
        "w02_series_fick_error"
      ],
      "formula_parts": [
        {
          "kind": "term",
          "text": "Y",
          "term": "yval"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "term",
              "text": "C",
              "term": "yval"
            }
          ],
          "den": [
            {
              "kind": "term",
              "text": "OEL",
              "term": "oel1"
            }
          ]
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "UCL",
          "term": "ucl"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "term",
          "text": "Y",
          "term": "yval"
        },
        {
          "kind": "sym",
          "text": " + "
        },
        {
          "kind": "const",
          "text": "SAE",
          "term": "sae",
          "blank": "SAE"
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "LCL",
          "term": "lcl"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "term",
          "text": "Y",
          "term": "yval"
        },
        {
          "kind": "sym",
          "text": " − "
        },
        {
          "kind": "const",
          "text": "SAE",
          "term": "sae",
          "blank": "SAE"
        }
      ],
      "formula_terms": [
        {
          "term": "yval",
          "label": "Y = C / OEL (표준화 농도)",
          "kind": "이해",
          "note": "측정농도(C)를 노출기준(OEL)으로 나눈 무차원 비. Y=1이 곧 기준선!"
        },
        {
          "term": "sae",
          "label": "SAE (시료채취·분석오차)",
          "kind": "암기",
          "note": "95% 단측 신뢰수준의 오차 폭(1.645 × CV_T). Y 위아래로 오차막대를 펼친다"
        },
        {
          "term": "ucl",
          "label": "UCL = Y + SAE (신뢰상한)",
          "kind": "이해",
          "note": "UCL ≤ 1.0이면 오차를 다 더해도 기준선 아래 → '미초과(적합)' 확정"
        },
        {
          "term": "lcl",
          "label": "LCL = Y − SAE (신뢰하한)",
          "kind": "이해",
          "note": "LCL > 1.0이면 오차를 다 빼도 기준선 위 → '초과(부적합)' 확정"
        },
        {
          "term": "oel1",
          "label": "기준선 1.0 (OEL)",
          "kind": "암기",
          "note": "LCL ≤ 1 < UCL처럼 오차막대가 1.0 선에 걸치면 '초과 가능성 있음' 판정"
        }
      ],
      "variables": [
        {
          "sym": "Y",
          "name": "표준화 노출농도",
          "unit": "무차원",
          "warn": "표준화 값 산정에 필요한 두 항목은 '측정치(C)'와 '노출기준(OEL)' (평균·표준편차 아님!)"
        },
        {
          "sym": "SAE",
          "name": "시료채취·분석오차",
          "unit": "무차원",
          "warn": "단일 전시간 시료 기준. 여러 시료 연속 측정 시 √(∑tᵢ²) 등으로 축소"
        },
        {
          "sym": "UCL",
          "name": "95% 신뢰상한값",
          "unit": "무차원",
          "warn": "사업주(자체) 입장에서 '미초과'를 입증할 때 UCL ≤ 1 확인"
        },
        {
          "sym": "LCL",
          "name": "95% 신뢰하한값",
          "unit": "무차원",
          "warn": "감독관(OSHA) 입장에서 '초과'를 입증할 때 LCL > 1 확인"
        }
      ],
      "unit_check": "Y = (mg/m³)/(mg/m³) = 무차원  →  UCL, LCL도 무차원 (기준 1.0과 직접 비교)",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w03_sae_ucl_lcl.html",
        "fallback_svg": "../../figures/w03_sae_ucl_lcl.svg",
        "media_slot": "w03/w03_sae_ucl_lcl.mp4",
        "media_available": null
      },
      "worked_example": {
        "prompt": "납(OEL = 0.05 mg/m³, SAE = 0.132)을 8시간 측정한 결과가 ① 0.065 mg/m³일 때와 ② 0.045 mg/m³일 때의 LCL·UCL 및 판정은?",
        "steps": [
          "① C = 0.065 mg/m³: Y = 0.065 / 0.05 = 1.30 → LCL = 1.30 − 0.132 = 1.168 > 1.0 → '노출기준 초과' 확정!",
          "② C = 0.045 mg/m³: Y = 0.045 / 0.05 = 0.90 → LCL = 0.90 − 0.132 = 0.768, UCL = 0.90 + 0.132 = 1.032",
          "② 판정: LCL(0.768) ≤ 1.0 < UCL(1.032) → 측정값은 기준 미만(0.90)이지만 오차막대가 1.0을 걸치므로 '초과 가능성 있음'!"
        ],
        "verify_expr": "round(0.065 / 0.05 - 0.132, 3) == 1.168 and round(0.045 / 0.05 + 0.132, 3) == 1.032"
      },
      "traps": [
        "부등호 방향 암기 함정: 'LCL > 1 → 초과', 'UCL ≤ 1 → 미초과', 'LCL ≤ 1 < UCL → 초과 가능성' (LCL ≤ 1을 초과라고 쓰면 오답!)",
        "Y가 0.90(기준 미만)이어도 UCL이 1.032로 1을 넘으면 '미초과'가 아니라 '초과 가능성'으로 판정된다",
        "Y가 매우 작아 Y < SAE이면 LCL이 음수(예: 0.05 − 0.12 = −0.07)가 될 수 있으며 기출에서도 그대로 음수 선택지가 정답으로 나온다"
      ],
      "week": 3,
      "chapter_title": "작업환경측정 II — 노출기준과 통계 판정",
      "part": "Part I. 산업위생의 기초",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    },
    {
      "id": "w03_lognormal_x95",
      "category": "노출·통계",
      "title": "대수정규분포 (GM · GSD · X₉₅) · 초과확률 z · 변이계수 (CV) · 표준오차 (SE)",
      "question": "기하평균(GM)이 노출기준의 절반(20 ppm)인데, 왜 기하표준편차(GSD)가 2.0이면 위험 판정이 날까?",
      "usage": "오른쪽 꼬리가 긴 작업장 노출농도를 대수정규분포로 해석해 기하평균(GM)·기하표준편차(GSD)·상위 95백분위(X₉₅)·초과확률 z값 및 정밀도 지표(CV·SE)를 평가할 때",
      "mode": [
        "이해",
        "암기"
      ],
      "priority": 1,
      "source_tags": [
        "슬라이드",
        "교재",
        "quiz"
      ],
      "stats": {
        "unique_q": 22,
        "total_appearances": 35,
        "last_year": 2022
      },
      "cross_refs": [
        "w03_sae_ucl_lcl",
        "w03_twa_denominator",
        "w02_loq_min_time"
      ],
      "formula_parts": [
        {
          "kind": "term",
          "text": "X₉₅",
          "term": "x95"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "term",
          "text": "GM",
          "term": "gm"
        },
        {
          "kind": "sym",
          "text": " × "
        },
        {
          "kind": "term",
          "text": "GSD",
          "term": "gsd"
        },
        {
          "kind": "const",
          "text": "1.645",
          "term": "z95",
          "blank": "1.645"
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "GSD",
          "term": "gsd"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "term",
              "text": "X₈₄.₁",
              "term": "pct"
            }
          ],
          "den": [
            {
              "kind": "term",
              "text": "X₅₀",
              "term": "pct"
            }
          ]
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "CV",
          "term": "cv"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "term",
              "text": "SD",
              "term": "cv"
            }
          ],
          "den": [
            {
              "kind": "term",
              "text": "AM",
              "term": "cv"
            }
          ]
        }
      ],
      "formula_terms": [
        {
          "term": "x95",
          "label": "X₉₅ (상위 95백분위수)",
          "kind": "이해",
          "note": "전체 노출의 95%가 이 값 이하. AIHA 평가에서 X₉₅ ≤ OEL이면 허용 가능(초과확률 < 5%)"
        },
        {
          "term": "gm",
          "label": "GM (기하평균 = X₅₀)",
          "kind": "이해",
          "note": "대수정규분포의 중앙값(50%)이자 로그변환 평균의 지수값: GM = (x₁·x₂⋯xₙ)^(1/n)"
        },
        {
          "term": "gsd",
          "label": "GSD (기하표준편차 ≥ 1)",
          "kind": "이해",
          "note": "곱셈 배율로 퍼진 정도! GSD가 커지면 오른쪽 꼬리가 급격히 길어져 X₉₅가 폭증한다"
        },
        {
          "term": "z95",
          "label": "1.645 (단측 95% z값)",
          "kind": "암기",
          "note": "초과확률 z = ln(OEL/GM) / ln(GSD). z < 1.645이면 OEL 초과확률이 5%를 넘는다!"
        },
        {
          "term": "pct",
          "label": "X₈₄.₁ / X₅₀ = X₅₀ / X₁₅.₉",
          "kind": "암기",
          "note": "누적 대수정규확률지에서 84.1%, 50%, 15.9% 세 지점으로 GSD를 바로 계산"
        },
        {
          "term": "cv",
          "label": "CV = SD/AM · SE = SD/√n",
          "kind": "암기",
          "note": "변이계수(CV)는 단위가 다른 집단의 정밀도 비교, 표준오차(SE)는 표본평균의 산포"
        }
      ],
      "variables": [
        {
          "sym": "GM",
          "name": "기하평균",
          "unit": "ppm 또는 mg/m³",
          "warn": "항상 최빈값 < GM(중앙값) < 산술평균(AM) 순서로 오른쪽으로 치우친다"
        },
        {
          "sym": "GSD",
          "name": "기하표준편차",
          "unit": "무차원 (≥ 1.0)",
          "warn": "단위가 없는 배율! GSD = 1이면 산포가 0(모든 측정값이 동일)"
        },
        {
          "sym": "z",
          "name": "초과확률 표준정규변수",
          "unit": "무차원",
          "warn": "z = ln(OEL/GM) / ln(GSD). z가 작을수록 OEL 초과확률이 커짐"
        },
        {
          "sym": "CV / SE",
          "name": "변이계수 / 표준오차",
          "unit": "%(또는 무차원) / 농도단위",
          "warn": "CV = SD/AM (표준오차 아님!), SE = SD/√n (표본수 n이 4배면 SE는 절반)"
        }
      ],
      "unit_check": "X₉₅ = ppm × (무차원)^1.645 = ppm  |  GSD = μm / μm = 무차원",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w03_lognormal_x95.html",
        "fallback_svg": "../../figures/w03_lognormal_x95.svg",
        "media_slot": "w03/w03_lognormal_x95.mp4",
        "media_available": null
      },
      "worked_example": {
        "prompt": "① 톨루엔(OEL = 50 ppm)의 노출분포가 GM = 20 ppm, GSD = 2.0일 때 X₉₅와 초과확률 z값은? ② 입경 중앙값(X₅₀) = 1.12 μm, 84.1%값 = 2.68 μm일 때 GSD는?",
        "steps": [
          "95백분위수 계산: X₉₅ = GM × GSD^1.645 = 20 × 2.0^1.645 = 20 × 3.1275 = 62.55 ppm (> 50 ppm → 부적합!)",
          "초과확률 z값: z = ln(50 / 20) / ln(2.0) = ln(2.5) / ln(2.0) = 0.9163 / 0.6931 = 1.322 (< 1.645 → 약 9.3% 초과)",
          "누적분포 GSD: GSD = X₈₄.₁ / X₅₀ = 2.68 / 1.12 = 2.39"
        ],
        "verify_expr": "round(20 * pow(2.0, 1.645), 2) == 62.55 and round(log(50 / 20) / log(2.0), 3) == 1.322 and round(2.68 / 1.12, 2) == 2.39"
      },
      "traps": [
        "GSD를 구할 때 필요한 누적백분위는 15.9%, 50.0%, 84.1% 3가지 — 18.1%나 95%는 오답 함정",
        "변이계수(CV) = 표준편차(SD) / 산술평균(AM) — '표준오차/평균' 또는 '기하평균'으로 바꾼 선지가 단골 오답",
        "대수정규분포에서 GM은 '대표치(중앙값)'이지만, 만성 누적노출량 평가의 '평균 노출(Mean Exposure)'을 가장 잘 나타내는 값은 산술평균(AM)이다"
      ],
      "week": 3,
      "chapter_title": "작업환경측정 II — 노출기준과 통계 판정",
      "part": "Part I. 산업위생의 기초",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    },
    {
      "id": "w04_dose_response_mos",
      "category": "독성",
      "title": "용량-반응 곡선 (ED₅₀ · TD₅₀ · LD₅₀) · 안전역 (LD₁/ED₉₉) · 위험성 · Haber 법칙",
      "question": "LD₅₀이 ED₅₀의 10배인 물질이라도 곡선 기울기가 완만하면 왜 안전하지 않을까?",
      "usage": "유효량(ED)·중독량(TD)·치사량(LD) S자 곡선에서 안전역(MOS = LD₁/ED₉₉)과 치료지수(TI = LD₅₀/ED₅₀)를 구분하고, 위험성(Risk ∝ Hazard × Exposure)과 Haber 법칙(K = C × t)을 적용할 때",
      "mode": [
        "이해",
        "암기"
      ],
      "priority": 1,
      "source_tags": [
        "슬라이드",
        "교재",
        "quiz"
      ],
      "stats": {
        "unique_q": 16,
        "total_appearances": 25,
        "last_year": 2022
      },
      "cross_refs": [
        "w04_shd_adi_air",
        "w04_clearance_interactions",
        "w03_twa_denominator"
      ],
      "formula_parts": [
        {
          "kind": "term",
          "text": "안전역 (MOS)",
          "term": "mos"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "const",
              "text": "LD₁",
              "term": "tails",
              "blank": "LD₁"
            }
          ],
          "den": [
            {
              "kind": "const",
              "text": "ED₉₉",
              "term": "tails",
              "blank": "ED₉₉"
            }
          ]
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "Risk",
          "term": "risk"
        },
        {
          "kind": "sym",
          "text": " ∝ "
        },
        {
          "kind": "term",
          "text": "Hazard × Exposure",
          "term": "risk"
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "K",
          "term": "haber"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "term",
          "text": "C × t",
          "term": "haber"
        }
      ],
      "formula_terms": [
        {
          "term": "mos",
          "label": "안전역 MOS = LD₁ / ED₉₉",
          "kind": "암기",
          "note": "기울기까지 고려한 엄격한 안전 지표! MOS > 1이어야 99% 유효 용량에서 치사 꼬리와 겹치지 않는다"
        },
        {
          "term": "tails",
          "label": "LD₁ (1% 치사) vs ED₉₉ (99% 유효)",
          "kind": "이해",
          "note": "치료지수(LD₅₀/ED₅₀)가 커도 S자 곡선이 완만하면 LD₁ < ED₉₉가 되어 치사 꼬리가 겹친다"
        },
        {
          "term": "edtdld",
          "label": "ED₅₀ < TD₅₀ < LD₅₀ 순서",
          "kind": "이해",
          "note": "유효량(가역 반응) < 중독량(독성 발현) < 치사량(사망). LD₅₀이 작을수록 급성독성이 강함!"
        },
        {
          "term": "risk",
          "label": "위험성 ∝ 유해성(독성) × 노출량",
          "kind": "암기",
          "note": "고독성 물질이라도 노출을 0으로 차단하면 위험성(Risk)은 0으로 관리 가능"
        },
        {
          "term": "haber",
          "label": "Haber 법칙 (K = C × t)",
          "kind": "암기",
          "note": "농도(C)와 노출시간(t)의 곱이 같으면 동일한 급성 독성반응(K)이 나타난다는 쌍곡선 관계"
        }
      ],
      "variables": [
        {
          "sym": "ED₅₀ / TD₅₀ / LD₅₀",
          "name": "반수 유효량·중독량·치사량",
          "unit": "mg/kg (흡입 시 ppm, mg/m³)",
          "warn": "LD₅₀ 숫자가 작을수록 독성이 크다! (예: 1 mg/kg이 500 mg/kg보다 500배 맹독)"
        },
        {
          "sym": "MOS",
          "name": "안전역 (Margin of Safety)",
          "unit": "무차원",
          "warn": "치료지수 TI = LD₅₀/ED₅₀와 구분! 안전역은 LD₁/ED₉₉ (1 초과가 안전)"
        },
        {
          "sym": "K",
          "name": "Haber 유해지수",
          "unit": "ppm·hr 등",
          "warn": "K = C × t (C/t나 C²t 아님!). 일정 농도·시간 범위의 급성 가스 노출에서 성립"
        },
        {
          "sym": "Risk",
          "name": "위험성 (위해도)",
          "unit": "확률·지수",
          "warn": "유해성(Hazard, 독성 본질) × 노출(Exposure, 농도·시간·경로)"
        }
      ],
      "unit_check": "MOS = (mg/kg) / (mg/kg) = 무차원  |  K = ppm × hr = ppm·hr",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w04_dose_response_mos.html",
        "fallback_svg": "../../figures/w04_dose_response_mos.svg",
        "media_slot": "w04/w04_dose_response_mos.mp4",
        "media_available": null
      },
      "worked_example": {
        "prompt": "어떤 화학물질의 ED₅₀ = 10 mg/kg, LD₅₀ = 100 mg/kg이지만 곡선이 완만해 ED₉₉ = 40 mg/kg, LD₁ = 25 mg/kg일 때 치료지수(TI)와 안전역(MOS)은? 또한 Haber 법칙으로 50 ppm × 4 hr와 동등한 2시간 노출 농도는?",
        "steps": [
          "치료지수(TI) = LD₅₀ / ED₅₀ = 100 / 10 = 10.0 (50% 중앙값만 보면 10배 여유가 있어 보임)",
          "안전역(MOS) = LD₁ / ED₉₉ = 25 / 40 = 0.625 (< 1.0 → 꼬리가 겹쳐 실제로는 위험!)",
          "Haber 법칙: K = C₁ × t₁ = 50 × 4 = 200 ppm·hr → t₂ = 2 hr일 때 C₂ = 200 / 2 = 100.0 ppm"
        ],
        "verify_expr": "round(100 / 10, 1) == 10.0 and round(25 / 40, 3) == 0.625 and round((50 * 4) / 2, 1) == 100.0"
      },
      "traps": [
        "안전역 분자·분모 뒤집기 함정: 반드시 LD₁(치사 하한)이 분자, ED₉₉(유효 상한)가 분모! (ED₁/LD₉₉는 오답)",
        "흡입 독성 실험에서 반수치사농도는 LD₅₀(mg/kg)이 아니라 LC₅₀(ppm 또는 mg/m³)으로 표기한다",
        "위험성(Risk)과 유해성(Hazard)의 구분: 유해성은 물질 고유의 독성(바꿀 수 없음), 위험성은 노출을 줄여 낮출 수 있다"
      ],
      "week": 4,
      "chapter_title": "산업독성학 I — 용량·반응과 역치",
      "part": "Part II. 유해인자와 건강영향",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    },
    {
      "id": "w04_shd_adi_air",
      "category": "독성",
      "title": "인체 안전용량 (SHD) · 허용섭취량 (ADI) · 공기 중 허용농도 역산",
      "question": "동물실험 역치(ThD₀)에서 사람 8시간 작업장 공기 중 허용농도(mg/m³)는 어떤 단계로 깎여 나올까?",
      "usage": "동물실험 역치(ThD₀/NOAEL)에 체중(W)과 안전계수(SF)를 적용해 인체 안전용량(SHD)·허용섭취량(ADI)을 산출하고, 8시간 호흡량·잔류율로 공기 중 허용농도(C)를 역산할 때",
      "mode": [
        "이해",
        "암기"
      ],
      "priority": 1,
      "source_tags": [
        "슬라이드",
        "교재",
        "quiz"
      ],
      "stats": {
        "unique_q": 15,
        "total_appearances": 26,
        "last_year": 2021
      },
      "cross_refs": [
        "w04_dose_response_mos",
        "w05_irritant_solubility_asbestos",
        "w03_twa_denominator"
      ],
      "formula_parts": [
        {
          "kind": "term",
          "text": "SHD",
          "term": "shd"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "term",
              "text": "ThD₀ × W",
              "term": "shd"
            }
          ],
          "den": [
            {
              "kind": "const",
              "text": "SF",
              "term": "sf",
              "blank": "SF"
            }
          ]
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "ADI",
          "term": "adi"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "term",
              "text": "NOAEL",
              "term": "adi"
            }
          ],
          "den": [
            {
              "kind": "const",
              "text": "SF",
              "term": "sf",
              "blank": "SF"
            }
          ]
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "C",
          "term": "cair"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "term",
              "text": "SHD",
              "term": "shd"
            }
          ],
          "den": [
            {
              "kind": "term",
              "text": "T · V · R",
              "term": "resp"
            }
          ]
        }
      ],
      "formula_terms": [
        {
          "term": "shd",
          "label": "SHD = ThD₀ × W / SF (인체 안전용량)",
          "kind": "이해",
          "note": "1일 체중 W kg인 사람이 안전하게 흡수할 수 있는 총 질량(mg/day)"
        },
        {
          "term": "sf",
          "label": "SF (안전계수 = 종간 10 × 개인차 10)",
          "kind": "암기",
          "note": "동물→사람(÷10) × 사람 내 민감군(÷10) = 기본 100. 자료 불확실 시 1,000 적용"
        },
        {
          "term": "adi",
          "label": "ADI = NOAEL / SF (1일 허용섭취량)",
          "kind": "암기",
          "note": "단위 체중당(mg/kg·day) 평생 매일 섭취해도 무해한 양. ADI × W = SHD"
        },
        {
          "term": "cair",
          "label": "C = SHD / (T·V·R) (공기 허용농도)",
          "kind": "이해",
          "note": "하루 안전용량(mg)을 8시간 동안 마신 공기 부피(m³)와 잔류율(R)로 나눈 농도(mg/m³)"
        },
        {
          "term": "resp",
          "label": "T · V · R (호흡 누적량)",
          "kind": "이해",
          "note": "보통 T = 8 hr, 경작업 호흡량 V = 1.25 m³/hr → 하루 호흡공기량 = 10 m³!"
        }
      ],
      "variables": [
        {
          "sym": "ThD₀ / NOAEL",
          "name": "동물실험 역치 / 최대무작용량",
          "unit": "mg/kg·day",
          "warn": "역치(ThD₀)와 독성량(TD)은 다르다! SHD 계산에는 TD가 아니라 ThD₀(또는 NOAEL)를 사용"
        },
        {
          "sym": "W",
          "name": "근로자 표준 체중",
          "unit": "kg",
          "warn": "문제에서 별도 제시 없으면 70 kg(또는 문제 조건 50·60 kg) 적용"
        },
        {
          "sym": "SF",
          "name": "안전계수 (불확실성계수 UF)",
          "unit": "무차원",
          "warn": "종간(10) × 개체간(10) = 100이 기본. 이미 '인체 안전흡수량'이 주어지면 SF로 또 나누지 않음!"
        },
        {
          "sym": "T · V · R",
          "name": "작업시간 · 호흡률 · 체내잔류율",
          "unit": "hr · m³/hr · 무차원",
          "warn": "R(잔류율·폐흡수비율)이 1 미만(예: 0.5)이면 분모가 작아져 허용농도 C는 높아진다"
        }
      ],
      "unit_check": "SHD = (mg/kg) × kg = mg  →  C = mg / (hr × (m³/hr) × 1) = mg/m³",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w04_shd_adi_air.html",
        "fallback_svg": "../../figures/w04_shd_adi_air.svg",
        "media_slot": "w04/w04_shd_adi_air.mp4",
        "media_available": null
      },
      "worked_example": {
        "prompt": "동물 역치 ThD₀ = 0.5 mg/kg에 안전계수 SF = 100을 적용해 인체 안전흡수량 0.005 mg/kg을 얻었다. 체중 W = 70 kg 근로자가 1일 8시간, 호흡률 V = 1.25 m³/hr, 잔류율 R = 1.0으로 작업할 때 공기 중 허용농도 C(mg/m³)는?",
        "steps": [
          "1일 인체 안전용량(SHD) = (ThD₀ / SF) × W = (0.5 / 100) × 70 = 0.005 × 70 = 0.35 mg/day",
          "8시간 총 유효 호흡량(T × V × R) = 8 hr × 1.25 m³/hr × 1.0 = 10.0 m³",
          "공기 중 허용농도 C = SHD / (T × V × R) = 0.35 mg / 10.0 m³ = 0.035 mg/m³"
        ],
        "verify_expr": "round((0.5 * 70 / 100) / (8 * 1.25 * 1.0), 3) == 0.035"
      },
      "traps": [
        "기출에서 '인체실험 결과 안전흡수량이 체중 kg당 0.005 mg'이라고 주어지면 이미 SF가 적용된 값(ADI)이므로 바로 ×W / (T·V·R)만 계산한다",
        "SHD 산출에 필요한 3요소는 ThD₀(NOAEL), 체중(W), 안전계수(SF) — '독성량(TD)'이나 '배설률'은 포함되지 않는다!",
        "호흡률 V가 L/min이나 L/hr로 주어지면 반드시 m³/hr로 환산(1 m³ = 1,000 L, ×60/1000)한 뒤 T(8 hr)와 곱해야 한다"
      ],
      "week": 4,
      "chapter_title": "산업독성학 I — 용량·반응과 역치",
      "part": "Part II. 유해인자와 건강영향",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    },
    {
      "id": "w04_clearance_interactions",
      "category": "독성",
      "title": "독성 상호작용 (상가·상승·가승·길항) · 신장 제거율 (Cl = UV/P) · 노출인년",
      "question": "독성 3인 물질과 무독성(0) 물질을 섞었더니 독성이 10이 됐다! 이건 상승일까 가승일까?",
      "usage": "복합 독성물질의 4가지 상호작용(상가·상승·가승·길항)을 구별하고, 신장 혈장 제거율(Clearance)과 역학 코호트의 노출인년(Person-Years)을 계산할 때",
      "mode": [
        "암기",
        "이해"
      ],
      "priority": 2,
      "source_tags": [
        "슬라이드",
        "교재",
        "quiz"
      ],
      "stats": {
        "unique_q": 19,
        "total_appearances": 33,
        "last_year": 2021
      },
      "cross_refs": [
        "w03_mixture_ei_tlvmix",
        "w04_dose_response_mos",
        "w11_bei_half_life_wipe"
      ],
      "formula_parts": [
        {
          "kind": "term",
          "text": "Cl",
          "term": "cl"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "term",
              "text": "U × V",
              "term": "uv"
            }
          ],
          "den": [
            {
              "kind": "const",
              "text": "P",
              "term": "pval",
              "blank": "P"
            }
          ]
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "노출인년",
          "term": "py"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "term",
          "text": "∑ (Nᵢ × tᵢ)",
          "term": "py"
        }
      ],
      "formula_terms": [
        {
          "term": "cl",
          "label": "Cl (신장 제거율·청소율, mL/min)",
          "kind": "이해",
          "note": "1분 동안 독성물질이 완전히 제거되는 혈장의 부피(mL/min) [quiz 출제]"
        },
        {
          "term": "uv",
          "label": "U × V (단위시간 소변 배설량)",
          "kind": "이해",
          "note": "소변 농도(U, mg/mL) × 소변 유량(V, mL/min) = 분당 소변으로 빠져나간 질량(mg/min)"
        },
        {
          "term": "pval",
          "label": "P (혈장 중 물질 농도)",
          "kind": "암기",
          "note": "분당 배설 질량(UV)을 혈장 농도(P)로 나누면 몇 mL의 혈장이 청소됐는지 산출"
        },
        {
          "term": "inter",
          "label": "상호작용 4유형 (2+3=5 / 9 / 3+0=10 / 3+3=0)",
          "kind": "암기",
          "note": "상가(합), 상승(유독+유독 > 합), 가승(유독+무독 > 원래), 길항(감소·해독)"
        },
        {
          "term": "py",
          "label": "노출인년 (Person-Years)",
          "kind": "이해",
          "note": "각 군의 근로자 수(Nᵢ) × 노출 연수(tᵢ) 합계. 6개월은 0.5년으로 환산!"
        }
      ],
      "variables": [
        {
          "sym": "Cl",
          "name": "신장 제거율 (Clearance)",
          "unit": "mL/min",
          "warn": "농도 단위가 아니라 '정화되는 혈장 유량(mL/min)' 단위임에 주의"
        },
        {
          "sym": "U / P",
          "name": "소변 농도 / 혈장 농도",
          "unit": "mg/mL (동일 단위)",
          "warn": "U와 P의 질량/부피 단위가 서로 다르면 반드시 맞춘 뒤 약분해야 한다"
        },
        {
          "sym": "V",
          "name": "단위시간당 소변 배설량",
          "unit": "mL/min",
          "warn": "시간당(mL/hr)으로 주어지면 ÷60하여 분당(mL/min)으로 환산"
        },
        {
          "sym": "Nᵢ × tᵢ",
          "name": "노출인년 항",
          "unit": "인·년 (person-year)",
          "warn": "개월 수가 나오면 반드시 12로 나누어 연(year) 단위로 바꾼다"
        }
      ],
      "unit_check": "Cl = ((mg/mL) × (mL/min)) / (mg/mL) = mL/min",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w04_clearance_interactions.html",
        "fallback_svg": "../../figures/w04_clearance_interactions.svg",
        "media_slot": "w04/w04_clearance_interactions.mp4",
        "media_available": null
      },
      "worked_example": {
        "prompt": "① 소변 중 화학물질 A 농도 U = 28 mg/mL, 분당 소변 배설량 V = 1.5 mL/min, 혈장 농도 P = 0.2 mg/mL일 때 제거율(Cl)은? ② 근로자 10명이 6개월, 5명이 2년 근무한 노출인년은?",
        "steps": [
          "분당 배설 질량(분자) = U × V = 28 mg/mL × 1.5 mL/min = 42.0 mg/min",
          "신장 제거율(Cl) = (U × V) / P = 42.0 / 0.2 = 210.0 mL/min",
          "노출인년 = (10명 × 6/12년) + (5명 × 2년) = 5 + 10 = 15.0 인·년"
        ],
        "verify_expr": "round((28 * 1.5) / 0.2, 1) == 210.0 and round(10 * 0.5 + 5 * 2, 1) == 15.0"
      },
      "traps": [
        "상승작용 vs 가승작용 최빈출 구분: 둘 다 독성이 있는 물질이 합쳐져 커지면 '상승(2+3=9, 석면+흡연)', 한쪽은 독성이 없는데(0) 다른 물질 독성을 키우면 '가승(3+0=10, 이소프로판올+사염화탄소)'!",
        "길항작용(3+3=0 또는 감소)은 중독 해독제(납+Ca-EDTA, 수은+BAL) 원리로 활용되며, 상호작용 중 유일하게 독성이 줄어드는 성격",
        "신장 제거율 Cl = U×V/P에서 P와 U를 뒤집어 P×V/U로 계산하면 전혀 다른 값(0.01)이 나오므로 '소변이 위(U×V), 혈장이 아래(P)'로 기억"
      ],
      "week": 4,
      "chapter_title": "산업독성학 I — 용량·반응과 역치",
      "part": "Part II. 유해인자와 건강영향",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    },
    {
      "id": "w05_irritant_solubility_asbestos",
      "category": "독성",
      "title": "자극성 가스 수용성별 도달 부위 · 석면 종횡비 (AR > 3) · 흡입량 (C·Q·t)",
      "question": "물에 잘 녹는 암모니아는 코에서 멈추는데, 왜 물에 안 녹는 포스겐은 치명적인 폐부종을 일으킬까?",
      "usage": "자극성 가스의 수용성에 따른 호흡기 침투 부위를 구분하고, 계수 대상 석면 섬유(L ≥ 5 μm, AR = L/d > 3) 판정 및 1일 유해가스 흡입량(C×Q×t)을 산출할 때",
      "mode": [
        "이해",
        "암기"
      ],
      "priority": 1,
      "source_tags": [
        "슬라이드",
        "교재",
        "quiz"
      ],
      "stats": {
        "unique_q": 21,
        "total_appearances": 34,
        "last_year": 2022
      },
      "cross_refs": [
        "w02_particle_deposition",
        "w04_shd_adi_air",
        "w09_stokes_settling"
      ],
      "formula_parts": [
        {
          "kind": "term",
          "text": "AR (종횡비)",
          "term": "ar"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "term",
              "text": "L",
              "term": "len5"
            }
          ],
          "den": [
            {
              "kind": "term",
              "text": "d",
              "term": "ar"
            }
          ]
        },
        {
          "kind": "sym",
          "text": " > "
        },
        {
          "kind": "const",
          "text": "3",
          "term": "ar",
          "blank": "3"
        },
        {
          "kind": "sym",
          "text": "  (L ≥ "
        },
        {
          "kind": "const",
          "text": "5",
          "term": "len5",
          "blank": "5"
        },
        {
          "kind": "sym",
          "text": " μm)"
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "흡입량",
          "term": "inhale"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "term",
          "text": "C × Q × t",
          "term": "inhale"
        }
      ],
      "formula_terms": [
        {
          "term": "sol",
          "label": "수용성 높음 → 상기도 / 낮음 → 폐포",
          "kind": "이해",
          "note": "수용성↑(NH₃·HCl·SO₂): 코·인두 점막에 즉시 용해 / 수용성↓(NO₂·포스겐·O₃): 무자극 통과 후 지연성 폐부종!"
        },
        {
          "term": "ar",
          "label": "석면 종횡비 AR = L/d > 3 (3:1 초과)",
          "kind": "암기",
          "note": "길이 대 직경 비가 3:1보다 크고 직경이 가늘수록(d < 1.5 μm) 폐포 깊숙이 침투해 대식세포 식작용을 방해"
        },
        {
          "term": "len5",
          "label": "계수 기준 길이 L ≥ 5 μm",
          "kind": "암기",
          "note": "위상차현미경(PCM)으로 석면 농도(개/cm³)를 계수할 때 길이 5 μm 이상·종횡비 3:1 이상 섬유만 산정"
        },
        {
          "term": "inhale",
          "label": "흡입량 = C × Q × t",
          "kind": "이해",
          "note": "공기 중 농도(mg/m³) × 시간당 흡기량(m³/hr) × 노출시간(hr) = 총 흡입 질량(mg)"
        }
      ],
      "variables": [
        {
          "sym": "수용성",
          "name": "가스의 물 용해도",
          "unit": "고 / 중 / 저",
          "warn": "가스 침투 깊이의 1순위 결정 인자! (입자상 물질은 공기역학적 입경 분포가 결정)"
        },
        {
          "sym": "L / d",
          "name": "섬유 길이 / 직경(너비)",
          "unit": "μm / μm",
          "warn": "유해 석면 기준: L ≥ 5 μm, d < 1.5 μm(또는 3 μm 미만), 종횡비 L/d > 3"
        },
        {
          "sym": "C",
          "name": "공기 중 유해물질 농도",
          "unit": "mg/m³",
          "warn": "ppm으로 주어지면 mg/m³ = ppm × MW / 24.45로 먼저 환산"
        },
        {
          "sym": "Q · t",
          "name": "시간당 흡기량 · 작업시간",
          "unit": "m³/hr · hr",
          "warn": "1,250 L/hr = 1.25 m³/hr (1 m³ = 1,000 L 단위 환산 주의!)"
        }
      ],
      "unit_check": "AR = μm / μm = 무차원  |  흡입량 = (mg/m³) × (m³/hr) × hr = mg",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w05_irritant_solubility_asbestos.html",
        "fallback_svg": "../../figures/w05_irritant_solubility_asbestos.svg",
        "media_slot": "w05/w05_irritant_solubility_asbestos.mp4",
        "media_available": null
      },
      "worked_example": {
        "prompt": "① 길이 L = 12 μm, 직경 d = 1.0 μm인 섬유의 종횡비(AR)와 유해 석면 해당 여부는? ② CO 농도 10 mg/m³ 작업장에서 흡기량 1,250 L/hr로 8시간 작업 시 총 흡입량(mg)은?",
        "steps": [
          "석면 종횡비 판정: AR = L / d = 12 / 1.0 = 12.0 > 3, 또한 L = 12 μm ≥ 5 μm, d = 1.0 μm < 1.5 μm → 계수 대상 유해 석면 섬유 해당!",
          "흡기량 단위 환산: Q = 1,250 L/hr ÷ 1,000 = 1.25 m³/hr",
          "8시간 총 흡입량: C × Q × t = 10 mg/m³ × 1.25 m³/hr × 8 hr = 100.0 mg"
        ],
        "verify_expr": "round(12 / 1.0, 1) == 12.0 and round(10 * (1250 / 1000) * 8, 1) == 100.0"
      },
      "traps": [
        "수용성 vs 폐포 손상 역설 함정: '수용성이 높아서 폐포에 심각한 영향을 준다'는 대표 오답! 수용성이 낮아야 상기도를 통과해 폐포까지 도달한다",
        "자극제 3단 분류 암기: 상기도(암모니아·HCl·SO₂·포름알데히드·크롬산) / 상기도+기관지(염소·불소·브롬·요오드) / 폐포(이산화질소·포스겐·오존)",
        "석면 농도 단위는 mg/m³나 ppm이 아니라 반드시 '개/cm³(f/cc)'이며, 가장 독성이 강한 청석면(Crocidolite)은 사문석이 아닌 각섬석 계열이다"
      ],
      "week": 5,
      "chapter_title": "산업독성학 II — 가스·분진·중금속",
      "part": "Part II. 유해인자와 건강영향",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    },
    {
      "id": "w06_noise_dose",
      "category": "소음·물리",
      "title": "5 dB 교환율 · 누적 소음노출량(Dose) · 8시간 TWA",
      "question": "95 dB(A)에서 3시간, 90 dB(A)에서 4시간 일하면 하루 허용량을 넘길까?",
      "usage": "소음수준이 다른 여러 작업 구간을 거친 근로자의 1일 누적 소음노출량(Dose, %)과 8시간 TWA를 산출할 때",
      "mode": [
        "이해",
        "암기"
      ],
      "priority": 1,
      "source_tags": [
        "슬라이드",
        "교재",
        "quiz"
      ],
      "stats": {
        "unique_q": 23,
        "total_appearances": 33,
        "last_year": 2022
      },
      "cross_refs": [
        "w03_twa_denominator",
        "w03_mixture_ei",
        "w06_db_addition"
      ],
      "formula_parts": [
        {
          "kind": "sym",
          "text": "T = "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "const",
              "text": "8",
              "term": "base8",
              "blank": "8"
            }
          ],
          "den": [
            {
              "kind": "const",
              "text": "2",
              "term": "rate5"
            },
            {
              "kind": "sup",
              "text": "(L − 90) / 5",
              "term": "rate5",
              "blank": "(L−90)/5"
            }
          ]
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "sym",
          "text": "D(%) = "
        },
        {
          "kind": "term",
          "text": "∑(Cᵢ / Tᵢ)",
          "term": "bucket"
        },
        {
          "kind": "const",
          "text": " × 100",
          "term": "bucket",
          "blank": "×100"
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "sym",
          "text": "TWA = "
        },
        {
          "kind": "const",
          "text": "90",
          "term": "twa",
          "blank": "90"
        },
        {
          "kind": "sym",
          "text": " + "
        },
        {
          "kind": "const",
          "text": "16.61",
          "term": "twa",
          "blank": "16.61"
        },
        {
          "kind": "term",
          "text": " log₁₀(D / 100)",
          "term": "twa"
        }
      ],
      "formula_terms": [
        {
          "term": "base8",
          "label": "8시간 · 90 dB(A)",
          "kind": "암기",
          "note": "우리나라·OSHA 1일 8시간 기준 소음수준"
        },
        {
          "term": "rate5",
          "label": "5 dB 교환율 (2배)",
          "kind": "암기",
          "note": "소음이 5 dB 오를 때마다 허용시간은 절반(수도꼭지 유량 2배)"
        },
        {
          "term": "bucket",
          "label": "∑(Cᵢ/Tᵢ)×100",
          "kind": "이해",
          "note": "구간별 허용 몫을 물통(100%)에 누적 — 넘치면 초과"
        },
        {
          "term": "twa",
          "label": "90 + 16.61 log(D/100)",
          "kind": "암기",
          "note": "5 dB 교환율 기준 상수 16.61 (= 5 / log₁₀2)"
        }
      ],
      "variables": [
        {
          "sym": "L",
          "name": "구간 소음수준",
          "unit": "dB(A)",
          "warn": "A특성(Slow) 기준. 80 dB(A) 미만(Threshold)은 누적 제외"
        },
        {
          "sym": "Tᵢ",
          "name": "허용 노출시간",
          "unit": "hr",
          "warn": "90→8h, 95→4h, 100→2h, 105→1h, 110→0.5h, 115→0.25h(상한)"
        },
        {
          "sym": "Cᵢ",
          "name": "실제 노출시간",
          "unit": "hr",
          "warn": "혼합물 EI의 Cᵢ는 '농도'이지만 소음 Dose의 Cᵢ는 '시간'!"
        },
        {
          "sym": "D",
          "name": "누적 소음노출량",
          "unit": "%",
          "warn": "D > 100%이면 노출기준 초과"
        }
      ],
      "unit_check": "(hr / hr) × 100 = 무차원(%)",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w06_noise_dose.html",
        "fallback_svg": "../../figures/w06_db_addition.svg",
        "media_slot": "w06/w06_noise_dose.mp4",
        "media_available": null
      },
      "worked_example": {
        "prompt": "95 dB(A)에서 3시간, 100 dB(A)에서 1시간, 90 dB(A)에서 3시간 노출 시 Dose(%)와 8시간 TWA(dB(A))는?",
        "steps": [
          "허용시간 산출: 95 dB → T₁ = 4h, 100 dB → T₂ = 2h, 90 dB → T₃ = 8h",
          "물통 누적 Dose: D = (3/4 + 1/2 + 3/8) × 100 = (0.75 + 0.5 + 0.375) × 100 = 162.5% (> 100% 초과)",
          "8시간 TWA 환산: TWA = 90 + 16.61 × log₁₀(162.5 / 100) = 90 + 16.61 × 0.2109 = 93.5 dB(A)"
        ],
        "verify_expr": "round((3/4 + 1/2 + 3/8) * 100, 1) == 162.5 and round(90 + 16.61 * log10(1.625), 1) == 93.5"
      },
      "traps": [
        "혼합물 EI = ∑(Cᵢ/Tᵢ)는 '농도의 비(무차원)'이고, 소음 Dose는 '시간의 비(%)' — 기호 Cᵢ, Tᵢ가 같아 가장 많이 헷갈림",
        "고용노동부 고시 소음노출량계 설정값: Criteria = 90 dB, Exchange Rate = 5 dB, Threshold = 80 dB (ACGIH는 85/3 dB)",
        "Dose = 300%일 때 TWA = 90 + 16.61 × log₁₀(3) ≈ 97.9 dB(A) (단순 비례 아님!)"
      ],
      "week": 6,
      "chapter_title": "소음·진동",
      "part": "Part II. 유해인자와 건강영향",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    },
    {
      "id": "w06_db_addition",
      "category": "소음·물리",
      "title": "dB 에너지 합성 · 거리감쇠 (구면 4πr² · 반구면 2πr² · 선음원)",
      "question": "90 dB 기계 옆에 93 dB 기계를 켜면 왜 183 dB이 아니라 94.8 dB일까?",
      "usage": "여러 소음원의 합성소음도를 구하고, 점음원(구면·반구면) 및 선음원(원통면)의 거리 감쇠를 계산할 때",
      "mode": [
        "이해",
        "암기"
      ],
      "priority": 1,
      "source_tags": [
        "슬라이드",
        "교재",
        "quiz"
      ],
      "stats": {
        "unique_q": 17,
        "total_appearances": 29,
        "last_year": 2022
      },
      "cross_refs": [
        "w06_noise_dose",
        "w07_inverse_square"
      ],
      "formula_parts": [
        {
          "kind": "term",
          "text": "L합",
          "term": "sum"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "const",
          "text": "10",
          "term": "sum",
          "blank": "10"
        },
        {
          "kind": "term",
          "text": " log₁₀( ∑ 10^(Lᵢ/10) )",
          "term": "sum"
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "점음원 ΔL = ",
          "term": "point"
        },
        {
          "kind": "const",
          "text": "20",
          "term": "point",
          "blank": "20"
        },
        {
          "kind": "term",
          "text": " log(r₂/r₁)",
          "term": "point"
        },
        {
          "kind": "sep",
          "text": "  ·  "
        },
        {
          "kind": "term",
          "text": "선음원 ΔL = ",
          "term": "line"
        },
        {
          "kind": "const",
          "text": "10",
          "term": "line",
          "blank": "10"
        },
        {
          "kind": "term",
          "text": " log(r₂/r₁)",
          "term": "line"
        }
      ],
      "formula_terms": [
        {
          "term": "sum",
          "label": "에너지 합 10 log(∑10^(L/10))",
          "kind": "이해",
          "note": "dB은 로그 눈금이라 직접 못 더함 → 에너지(10^(L/10))로 풀어 더한 뒤 다시 로그!"
        },
        {
          "term": "point",
          "label": "점음원 구면 (4πr², −6 dB)",
          "kind": "이해",
          "note": "거리 2배 → 구면 넓이 4배 → 에너지 1/4 → 10 log(1/4) = −6 dB"
        },
        {
          "term": "hemi",
          "label": "반구면파 (I = W / 2πr²)",
          "kind": "암기",
          "note": "바닥(반자유공간) 위 음원은 반구로만 퍼져 자유공간(4πr²)보다 세기가 2배(+3 dB)"
        },
        {
          "term": "line",
          "label": "선음원 원통면 (2πrL, −3 dB)",
          "kind": "이해",
          "note": "도로·배관처럼 긴 음원은 원통면으로 퍼져 거리 2배 → 넓이 2배 → −3 dB"
        }
      ],
      "variables": [
        {
          "sym": "Lᵢ",
          "name": "개별 음원 소음도",
          "unit": "dB",
          "warn": "동일 기계 n대 합성 간편식: L합 = L₁ + 10 log₁₀(n) (2대 +3 dB, 4대 +6 dB, 10대 +10 dB)"
        },
        {
          "sym": "r₁, r₂",
          "name": "음원으로부터의 거리",
          "unit": "m",
          "warn": "점음원은 20 log(거리 2배 −6 dB), 선음원은 10 log(거리 2배 −3 dB)"
        },
        {
          "sym": "I",
          "name": "음의 세기",
          "unit": "W/m²",
          "warn": "자유공간(구면) W/(4πr²) vs 반자유공간(바닥 위 반구면) W/(2πr²)"
        }
      ],
      "unit_check": "W / m² = 음의 세기 I (구면 4πr²와 원통면 2πrL의 지수 차이 2 vs 1이 곧 20 log vs 10 log!)",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w06_db_addition.html",
        "fallback_svg": "../../figures/w06_distance_attenuation.svg",
        "media_slot": "w06/w06_db_addition.mp4",
        "media_available": null
      },
      "worked_example": {
        "prompt": "(1) 90 dB과 93 dB 기계가 동시에 가동될 때 합성소음도는? (2) 출력 1,000 W 점음원이 바닥 위 반자유공간에 있을 때 20 m 지점의 음의 세기(W/m²)는?",
        "steps": [
          "(1) 에너지 변환: 10^(90/10) = 1.0×10⁹, 10^(93/10) ≈ 2.0×10⁹ → 합 = 3.0×10⁹",
          "(1) 로그 복귀: L합 = 10 log₁₀(3.0×10⁹) = 10 × 9.477 = 94.8 dB (큰 쪽 93 dB + 1.8 dB)",
          "(2) 반자유공간(반구면파): I = W / (2πr²) = 1,000 / (2π × 20²) = 1,000 / 2,513.3 ≈ 0.40 W/m²"
        ],
        "verify_expr": "round(10 * log10(10**9.0 + 10**9.3), 1) == 94.8 and round(1000 / (2 * 3.14159265 * 400), 2) == 0.40"
      },
      "traps": [
        "두 소음의 차이가 0 dB이면 +3 dB, 3 dB이면 +1.8 dB, 10 dB 이상 차이나면 작은 소음은 무시(+0.4 dB 이하)",
        "바닥 위 반자유공간(반구면파)은 4πr²가 아니라 2πr²로 나눈다 (구면파의 2배!)",
        "음압(진폭)은 20 log, 파워·세기는 10 log — 점음원 거리감쇠가 20 log인 이유는 넓이 r²의 제곱 2가 로그 앞으로 나와 10×2=20이 되기 때문!"
      ],
      "week": 6,
      "chapter_title": "소음·진동",
      "part": "Part II. 유해인자와 건강영향",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    },
    {
      "id": "w06_spl_pwl_wavelength",
      "category": "소음·물리",
      "title": "음압레벨(20 log) vs 파워·세기(10 log) · 음속·파장 · 옥타브밴드 · sone/phon",
      "question": "음압이 2배가 되면 왜 +3 dB이 아니라 +6 dB이 되고, 25℃에서 1,000 Hz 소리의 파장은 왜 35 cm일까?",
      "usage": "음압(P)·파워(W)·세기(I)를 데시벨(dB)로 환산하고, 기온에 따른 음속·파장, 1/1 옥타브밴드 경계, 청감 크기(sone/phon)를 계산할 때",
      "mode": [
        "이해",
        "암기"
      ],
      "priority": 1,
      "source_tags": [
        "슬라이드",
        "교재",
        "quiz"
      ],
      "stats": {
        "unique_q": 19,
        "total_appearances": 31,
        "last_year": 2022
      },
      "cross_refs": [
        "w06_db_addition",
        "w06_tl_absorption_rt"
      ],
      "formula_parts": [
        {
          "kind": "term",
          "text": "SPL = ",
          "term": "spl20"
        },
        {
          "kind": "const",
          "text": "20",
          "term": "spl20",
          "blank": "20"
        },
        {
          "kind": "term",
          "text": " log₁₀(P / P₀)",
          "term": "spl20"
        },
        {
          "kind": "sep",
          "text": "  ·  "
        },
        {
          "kind": "term",
          "text": "PWL = ",
          "term": "pwl10"
        },
        {
          "kind": "const",
          "text": "10",
          "term": "pwl10",
          "blank": "10"
        },
        {
          "kind": "term",
          "text": " log₁₀(W / W₀)",
          "term": "pwl10"
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "λ = ",
          "term": "wave"
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "const",
              "text": "331.5 + 0.6t",
              "term": "wave",
              "blank": "331.5+0.6t"
            }
          ],
          "den": [
            {
              "kind": "term",
              "text": "f",
              "term": "wave"
            }
          ]
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "f₁,₂ = f_c × 2",
          "term": "oct"
        },
        {
          "kind": "sup",
          "text": "±1/2",
          "term": "oct"
        },
        {
          "kind": "sep",
          "text": "  ·  "
        },
        {
          "kind": "term",
          "text": "sone = 2",
          "term": "sone"
        },
        {
          "kind": "sup",
          "text": "(phon−40)/10",
          "term": "sone",
          "blank": "(phon−40)/10"
        }
      ],
      "formula_terms": [
        {
          "term": "spl20",
          "label": "SPL = 20 log(P/P₀)",
          "kind": "이해",
          "note": "음의 세기 I = P²/(ρc)이므로 P가 2배 → 에너지(P²) 4배 → 10 log(2²) = 20 log(2) = +6 dB!"
        },
        {
          "term": "pwl10",
          "label": "PWL/SIL = 10 log",
          "kind": "암기",
          "note": "파워(W₀=10⁻¹² W)와 세기(I₀=10⁻¹² W/m²)는 에너지량 자체이므로 10 log (2배 → +3 dB)"
        },
        {
          "term": "wave",
          "label": "음속 c=331.5+0.6t · λ=c/f",
          "kind": "암기",
          "note": "기온 1℃ 상승마다 음속 +0.6 m/s (25℃ 약 346.5 m/s). 고주파수일수록 파장은 짧다"
        },
        {
          "term": "oct",
          "label": "1/1 옥타브 (f_c/√2 ~ f_c√2)",
          "kind": "암기",
          "note": "상한주파수 f₂가 하한주파수 f₁의 정확히 2배 (f₂/f₁ = 2), 중심주파수 f_c = √(f₁f₂)"
        },
        {
          "term": "sone",
          "label": "sone = 2^((phon−40)/10)",
          "kind": "암기",
          "note": "1 sone = 1,000 Hz · 40 dB(40 phon). 청감 크기 2배마다 +10 phon (A특성 = 40 phon 곡선)"
        }
      ],
      "variables": [
        {
          "sym": "P, P₀",
          "name": "실효음압 · 기준음압",
          "unit": "Pa (N/m²)",
          "warn": "기준음압 P₀ = 2×10⁻⁵ Pa = 2×10⁻⁵ N/m² = 2×10⁻⁴ dyne/cm² (단위 환산 함정 주의!)"
        },
        {
          "sym": "W, W₀",
          "name": "음향출력 · 기준출력",
          "unit": "W",
          "warn": "W₀ = 10⁻¹² W, I₀ = 10⁻¹² W/m². 음압은 20 log, 파워·세기는 10 log!"
        },
        {
          "sym": "c, t, λ",
          "name": "음속 · 기온 · 파장",
          "unit": "m/s, ℃, m",
          "warn": "공기 중 음속 c = 331.5 + 0.6t (0℃ 331.5, 20℃ 343.5, 25℃ 346.5 m/s)"
        },
        {
          "sym": "f_c",
          "name": "옥타브 중심주파수",
          "unit": "Hz",
          "warn": "표준 중심: 31.5, 63, 125, 250, 500, 1000, 2000, 4000, 8000 Hz"
        }
      ],
      "unit_check": "c/f = (m/s) / (1/s) = m  ·  I = P²/(ρc) = (N/m²)² / (kg/m³·m/s) = W/m²",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w06_spl_pwl_wavelength.html",
        "fallback_svg": "../../figures/w06_db_addition.svg",
        "media_slot": "w06/w06_spl_pwl_wavelength.mp4",
        "media_available": null
      },
      "worked_example": {
        "prompt": "(1) 25℃ 공기 중 1,000 Hz 음의 파장(m)은? (2) 음압 P = 20 N/m²의 SPL과 출력 W = 0.01 W의 PWL은? (3) 60 phon은 몇 sone인가?",
        "steps": [
          "(1) 음속 c = 331.5 + 0.6 × 25 = 346.5 m/s → 파장 λ = c / f = 346.5 / 1,000 = 0.3465 ≈ 0.35 m",
          "(2) SPL = 20 log₁₀(20 / 2×10⁻⁵) = 20 log₁₀(10⁶) = 120 dB · PWL = 10 log₁₀(0.01 / 10⁻¹²) = 10 log₁₀(10¹⁰) = 100 dB",
          "(3) sone = 2^((60 − 40) / 10) = 2² = 4 sone (40 phon보다 20 phon 크므로 주관적 크기 4배!)"
        ],
        "verify_expr": "round((331.5 + 0.6 * 25) / 1000, 2) == 0.35 and round(20 * log10(20 / 2e-5), 1) == 120.0 and round(10 * log10(0.01 / 1e-12), 1) == 100.0 and pow(2, (60 - 40) / 10) == 4"
      },
      "traps": [
        "SPL에 10 log를 쓰거나 PWL에 20 log를 쓰는 실수가 최빈출 함정 — '압력(진폭)=20, 파워·세기(에너지)=10'",
        "기준음압 2×10⁻⁵ N/m²(= Pa)과 2×10⁻⁴ dyne/cm²(= μbar)의 지수 차이(−5 vs −4) 혼동 금지!",
        "소음계 A특성은 40 phon, B특성은 70 phon, C특성은 100 phon 등청감곡선 기준 (1 sone = 1,000 Hz, 40 dB)"
      ],
      "week": 6,
      "chapter_title": "소음·진동",
      "part": "Part II. 유해인자와 건강영향",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    },
    {
      "id": "w06_tl_absorption_rt",
      "category": "소음·물리",
      "title": "차음 질량법칙(TL) vs 흡음(A·NR) · 평균흡음률 · 잔향시간(T)",
      "question": "무거운 벽으로 막는 '차음'과 다공질 재료를 붙이는 '흡음'은 왜 수식과 소음 저감 한계가 전혀 다를까?",
      "usage": "방음벽의 면밀도·주파수에 따른 투과손실(TL)과 실내 흡음력 증가에 따른 소음감소(NR)·잔향시간(T) 변화를 계산할 때",
      "mode": [
        "이해",
        "암기"
      ],
      "priority": 1,
      "source_tags": [
        "슬라이드",
        "교재",
        "quiz"
      ],
      "stats": {
        "unique_q": 15,
        "total_appearances": 28,
        "last_year": 2021
      },
      "cross_refs": [
        "w06_spl_pwl_wavelength",
        "w06_db_addition"
      ],
      "formula_parts": [
        {
          "kind": "term",
          "text": "TL = ",
          "term": "masslaw"
        },
        {
          "kind": "const",
          "text": "20",
          "term": "masslaw",
          "blank": "20"
        },
        {
          "kind": "term",
          "text": " log₁₀(m·f) − ",
          "term": "masslaw"
        },
        {
          "kind": "const",
          "text": "43",
          "term": "masslaw",
          "blank": "43"
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "NR = ",
          "term": "nr"
        },
        {
          "kind": "const",
          "text": "10",
          "term": "nr",
          "blank": "10"
        },
        {
          "kind": "term",
          "text": " log₁₀(A₂ / A₁)",
          "term": "nr"
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "T = ",
          "term": "rt"
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "const",
              "text": "0.161",
              "term": "rt",
              "blank": "0.161"
            },
            {
              "kind": "term",
              "text": " · V",
              "term": "rt"
            }
          ],
          "den": [
            {
              "kind": "term",
              "text": "A (= ᾱ·S)",
              "term": "absorb"
            }
          ]
        }
      ],
      "formula_terms": [
        {
          "term": "masslaw",
          "label": "질량법칙 TL = 20 log(mf)−43",
          "kind": "암기",
          "note": "벽체 면밀도(m) 또는 주파수(f)가 2배 → 차음효과 +6 dB (무겁고 기밀할수록 유리!)"
        },
        {
          "term": "absorb",
          "label": "총 흡음력 A = ∑αᵢSᵢ = ᾱS",
          "kind": "이해",
          "note": "다공질 흡음재가 반사음을 열로 흡수. 평균흡음률 ᾱ = ∑(αᵢSᵢ)/∑Sᵢ"
        },
        {
          "term": "nr",
          "label": "흡음 소음감소 NR = 10 log(A₂/A₁)",
          "kind": "이해",
          "note": "흡음력을 2배로 늘려도 반사음만 줄어 고작 +3 dB 감소 (직접음 차단 불가!)"
        },
        {
          "term": "rt",
          "label": "Sabine 잔향시간 T = 0.161V/A",
          "kind": "암기",
          "note": "음원 정지 후 60 dB 감쇠 시간(s). 체적 V에 비례, 총 흡음력 A에 반비례"
        }
      ],
      "variables": [
        {
          "sym": "m",
          "name": "벽체 면밀도",
          "unit": "kg/m²",
          "warn": "두께나 비중이 2배 → m 2배 → TL +6 dB (이론치, 실제 현장 약 4~5 dB)"
        },
        {
          "sym": "α, ᾱ",
          "name": "흡음률 · 평균흡음률",
          "unit": "무차원 (0~1)",
          "warn": "완전 반사 0, 완전 흡음 1. 흡음재는 다공질·경량, 차음재는 고밀도·무기공!"
        },
        {
          "sym": "A",
          "name": "총 흡음력",
          "unit": "m² (sabin)",
          "warn": "A = ∑(αᵢ Sᵢ). 잔향시간 T와 정확히 반비례 (A가 1.3배 → T는 1/1.3배)"
        },
        {
          "sym": "V, T",
          "name": "실내 체적 · 잔향시간",
          "unit": "m³, s",
          "warn": "잔향시간은 음압이 30 dB이 아니라 '60 dB' 감소하는 데 걸리는 시간!"
        }
      ],
      "unit_check": "T = 0.161 × (m³) / (m²) = s (상수 0.161의 단위가 s/m = 55.26 / c)",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w06_tl_absorption_rt.html",
        "fallback_svg": "../../figures/w06_distance_attenuation.svg",
        "media_slot": "w06/w06_tl_absorption_rt.mp4",
        "media_available": null
      },
      "worked_example": {
        "prompt": "(1) 면밀도 m = 20 kg/m² 벽에 500 Hz 소음이 입사할 때 이론 투과손실 TL은? (2) 15×25×3 m 작업장의 잔향시간이 0.238초일 때 총 흡음력을 30% 늘리면 변경된 잔향시간(s)과 소음감소량 NR(dB)은?",
        "steps": [
          "(1) 질량법칙: TL = 20 log₁₀(20 × 500) − 43 = 20 × 4 − 43 = 37.0 dB (면밀도 2배면 43.0 dB, +6 dB)",
          "(2) 잔향시간 T ∝ 1/A 이므로 A₂ = 1.3 A₁ → T₂ = 0.238 / 1.3 = 0.183 s",
          "(2) 흡음 소음감소량: NR = 10 log₁₀(1.3) = 1.14 dB (직접음이 아닌 실내 반사음 저감)"
        ],
        "verify_expr": "round(20 * log10(20 * 500) - 43, 1) == 37.0 and round(0.238 / 1.3, 3) == 0.183 and round(10 * log10(1.3), 2) == 1.14"
      },
      "traps": [
        "차음(질량법칙)은 2배마다 +6 dB(20 log), 흡음(NR)은 2배마다 +3 dB(10 log) — 계수 20 vs 10 혼동 최빈출!",
        "잔향시간 정의 함정: 음압이 '30 dB'이 아니라 '60 dB'(음에너지 10⁻⁶배) 감소하는 데 걸리는 시간",
        "흡음재는 다공질이라 소리가 그대로 통과하므로 차음재(방음벽·청력보호구)로는 부적합!"
      ],
      "week": 6,
      "chapter_title": "소음·진동",
      "part": "Part II. 유해인자와 건강영향",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    },
    {
      "id": "w06_nrr_hearing_vib",
      "category": "소음·물리",
      "title": "청력보호구(NRR) · 6분법 청력손실 · 진동레벨(VAL) · 방진 진동수비(√2)",
      "question": "NRR 27 귀마개가 현장에선 왜 고작 10 dB만 줄이고, 방진 스프링은 왜 r = f/f_n > √2 일 때만 진동을 막을까?",
      "usage": "청력보호구 OSHA 유효차음량, 6분법 평균청력손실, 진동가속도레벨(VAL), 방진마운트 공진 회피 조건을 계산할 때",
      "mode": [
        "이해",
        "암기"
      ],
      "priority": 1,
      "source_tags": [
        "슬라이드",
        "교재",
        "quiz"
      ],
      "stats": {
        "unique_q": 21,
        "total_appearances": 35,
        "last_year": 2021
      },
      "cross_refs": [
        "w06_noise_dose",
        "w06_spl_pwl_wavelength"
      ],
      "formula_parts": [
        {
          "kind": "term",
          "text": "ΔL(OSHA) = ",
          "term": "nrr"
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "term",
              "text": "NRR − ",
              "term": "nrr"
            },
            {
              "kind": "const",
              "text": "7",
              "term": "nrr",
              "blank": "7"
            }
          ],
          "den": [
            {
              "kind": "const",
              "text": "2",
              "term": "nrr",
              "blank": "2"
            }
          ]
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "6분법 = ",
          "term": "sixdiv"
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "term",
              "text": "a + 2b + 2c + d",
              "term": "sixdiv"
            }
          ],
          "den": [
            {
              "kind": "const",
              "text": "6",
              "term": "sixdiv",
              "blank": "6"
            }
          ]
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "VAL = ",
          "term": "val"
        },
        {
          "kind": "const",
          "text": "20",
          "term": "val",
          "blank": "20"
        },
        {
          "kind": "term",
          "text": " log₁₀(a / 10⁻⁵)",
          "term": "val"
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "r = ",
          "term": "iso"
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "term",
              "text": "f",
              "term": "iso"
            }
          ],
          "den": [
            {
              "kind": "term",
              "text": "f_n",
              "term": "iso"
            }
          ]
        },
        {
          "kind": "sym",
          "text": " > "
        },
        {
          "kind": "const",
          "text": "√2",
          "term": "iso",
          "blank": "√2"
        }
      ],
      "formula_terms": [
        {
          "term": "nrr",
          "label": "OSHA (NRR−7)×0.5 · 이중착용 +5",
          "kind": "암기",
          "note": "−7은 dB(C)→dB(A) 보정, ×0.5는 현장 밀착 감가. 귀마개+귀덮개 이중착용은 큰 쪽에 +5 dB만 가산"
        },
        {
          "term": "sixdiv",
          "label": "6분법 (a+2b+2c+d)/6",
          "kind": "암기",
          "note": "회화영역 1,000(b)·2,000 Hz(c)에 가중치 2배! 소음성 난청 초기 함몰은 4,000 Hz(C5 dip)"
        },
        {
          "term": "val",
          "label": "VAL = 20 log(a / 10⁻⁵)",
          "kind": "암기",
          "note": "진동가속도레벨 기준 a₀ = 10⁻⁵ m/s². 가속도(진폭)이므로 20 log 적용!"
        },
        {
          "term": "iso",
          "label": "방진 r = f/f_n > √2 (1.414)",
          "kind": "이해",
          "note": "r ≈ 1이면 공진 폭발(전달률 Tr ≫ 1)! r > √2 이상이어야 전달률 Tr < 1로 방진 효과 발생"
        }
      ],
      "variables": [
        {
          "sym": "NRR",
          "name": "차음평가지수",
          "unit": "dB",
          "warn": "OSHA: (NRR−7)×0.5. NIOSH는 귀덮개×0.75, 성형귀마개×0.50, 기타×0.30 적용"
        },
        {
          "sym": "a,b,c,d",
          "name": "주파수별 청력역치",
          "unit": "dB",
          "warn": "a=500, b=1000, c=2000, d=4000 Hz. 4분법은 (a+2b+c)/4, 3분법은 (a+b+c)/3"
        },
        {
          "sym": "a",
          "name": "진동가속도 실효치",
          "unit": "m/s²",
          "warn": "기준치 a₀ = 10⁻⁵ m/s² (10⁻³ cm/s²). SPL 기준 2×10⁻⁵ Pa와 헷갈리지 말 것!"
        },
        {
          "sym": "f, f_n",
          "name": "강제진동수 · 고유진동수",
          "unit": "Hz",
          "warn": "고유진동수 f_n = (1/2π)√(k/m) ≈ 5/√δ(cm). 스프링이 부드러울수록 f_n↓ → 방진↑"
        }
      ],
      "unit_check": "r = Hz / Hz = 무차원 · 무감쇠 전달률 Tr = 1 / |1 − r²| (r = √2일 때 Tr = 1)",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w06_nrr_hearing_vib.html",
        "fallback_svg": "../../figures/w06_db_addition.svg",
        "media_slot": "w06/w06_nrr_hearing_vib.mp4",
        "media_available": null
      },
      "worked_example": {
        "prompt": "(1) 86 dB(A) 작업장에서 NRR 19 귀덮개 착용 시 노출 소음(OSHA)은? (2) 500/1000/2000/4000 Hz 청력손실이 6/10/10/20 dB일 때 6분법 평균은? (3) a = 0.1 m/s²의 VAL과 r = 3.0일 때 무감쇠 진동전달률(%)은?",
        "steps": [
          "(1) OSHA 유효차음량 = (19 − 7) × 0.5 = 6.0 dB → 노출 소음 = 86 − 6 = 80.0 dB(A)",
          "(2) 6분법 평균청력손실 = (6 + 2×10 + 2×10 + 20) / 6 = 66 / 6 = 11.0 dB",
          "(3) VAL = 20 log₁₀(0.1 / 10⁻⁵) = 20 × 4 = 80.0 dB · 전달률 Tr = 1 / |1 − 3²| = 1/8 = 12.5% (87.5% 절감)"
        ],
        "verify_expr": "round(86 - (19 - 7) * 0.5, 1) == 80.0 and round((6 + 2 * 10 + 2 * 10 + 20) / 6, 1) == 11.0 and round(20 * log10(0.1 / 1e-5), 1) == 80.0 and round(1 / abs(1 - 3**2) * 100, 1) == 12.5"
      },
      "traps": [
        "OSHA NRR 계산에서 '−7'을 빠뜨리거나 '×0.5'를 빠뜨린 선지가 반드시 오답 보기로 출제됨 (예: 86−12=74)",
        "귀마개 + 귀덮개 이중착용 시 두 NRR을 단순 합산하지 않고, 높은 쪽 보호구에 +5 dB만 더한다!",
        "금속 코일스프링은 저주파 방진에 좋지만 감쇠(ζ)가 거의 없어 공진점(r ≈ 1)에서 진동이 폭발한다"
      ],
      "week": 6,
      "chapter_title": "소음·진동",
      "part": "Part II. 유해인자와 건강영향",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    },
    {
      "id": "w07_heat_balance_wbgt",
      "category": "소음·물리",
      "title": "열평형 · HSI · WBGT(옥내/옥외) · Oxford · 불쾌지수 · 풍랭지수",
      "question": "WBGT에서 왜 자연습구온도(Tnwb) 비중이 70%나 되고, 태양광선 유무에 따라 0.3과 0.2+0.1로 갈릴까?",
      "usage": "인체 열평형(S), 열압박지수(HSI), 옥내·옥외 WBGT, Oxford(WD), 불쾌지수(DI), 한랭 풍랭지수(WCI)를 산출·판정할 때",
      "mode": [
        "이해",
        "암기"
      ],
      "priority": 1,
      "source_tags": [
        "슬라이드",
        "교재",
        "quiz"
      ],
      "stats": {
        "unique_q": 26,
        "total_appearances": 44,
        "last_year": 2021
      },
      "cross_refs": [
        "w07_pressure_decompression",
        "w13_rmr_hertig_rest"
      ],
      "formula_parts": [
        {
          "kind": "term",
          "text": "S = M − W ± C ± R − E",
          "term": "heatbal"
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "WBGT옥내 = ",
          "term": "wbgt_in"
        },
        {
          "kind": "const",
          "text": "0.7",
          "term": "wbgt_in",
          "blank": "0.7"
        },
        {
          "kind": "term",
          "text": "Tnwb + ",
          "term": "wbgt_in"
        },
        {
          "kind": "const",
          "text": "0.3",
          "term": "wbgt_in",
          "blank": "0.3"
        },
        {
          "kind": "term",
          "text": "Tg",
          "term": "wbgt_in"
        },
        {
          "kind": "sep",
          "text": "  ·  "
        },
        {
          "kind": "term",
          "text": "WBGT옥외 = ",
          "term": "wbgt_out"
        },
        {
          "kind": "const",
          "text": "0.7",
          "term": "wbgt_out",
          "blank": "0.7"
        },
        {
          "kind": "term",
          "text": "Tnwb + ",
          "term": "wbgt_out"
        },
        {
          "kind": "const",
          "text": "0.2",
          "term": "wbgt_out",
          "blank": "0.2"
        },
        {
          "kind": "term",
          "text": "Tg + ",
          "term": "wbgt_out"
        },
        {
          "kind": "const",
          "text": "0.1",
          "term": "wbgt_out",
          "blank": "0.1"
        },
        {
          "kind": "term",
          "text": "Ta",
          "term": "wbgt_out"
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "HSI = 100 · ",
          "term": "hsi_di"
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "term",
              "text": "E필요",
              "term": "hsi_di"
            }
          ],
          "den": [
            {
              "kind": "term",
              "text": "E최대",
              "term": "hsi_di"
            }
          ]
        }
      ],
      "formula_terms": [
        {
          "term": "heatbal",
          "label": "열평형 S = M−W±C±R−E",
          "kind": "이해",
          "note": "M(대사열)과 복사(R)·대류(C)로 얻은 열을 땀 증발(E)로 방출. 한랭환경에선 ΔS = M−E−R−C"
        },
        {
          "term": "wbgt_in",
          "label": "옥내·그늘 0.7Tnwb + 0.3Tg",
          "kind": "암기",
          "note": "태양광선 없는 옥내·옥외 그늘! 건구온도(Ta) 항이 빠지고 흑구(Tg)가 0.3을 차지"
        },
        {
          "term": "wbgt_out",
          "label": "옥외(태양) 0.7Tnwb + 0.2Tg + 0.1Ta",
          "kind": "암기",
          "note": "땀 증발 지배력(Tnwb 70%) + 복사열(Tg 20%) + 기온(Ta 10%). 계수 합 = 1.0!"
        },
        {
          "term": "hsi_di",
          "label": "HSI · Oxford · DI · WCI",
          "kind": "암기",
          "note": "HSI=100(Ereq/Emax), Oxford=0.85Tw+0.15Td, DI=0.72(Td+Tw)+40.6, WCI=(10√v+10.45−v)(33−Ta)"
        }
      ],
      "variables": [
        {
          "sym": "Tnwb",
          "name": "자연습구온도",
          "unit": "℃",
          "warn": "습도·기류·증발 냉각력을 동시 반영 (WBGT 가중치 0.7로 압도적!)"
        },
        {
          "sym": "Tg",
          "name": "흑구온도",
          "unit": "℃",
          "warn": "직경 15 cm 검정 구리구로 복사열 측정 (안정화 시간 약 25분 소요)"
        },
        {
          "sym": "Ta",
          "name": "건구온도",
          "unit": "℃",
          "warn": "태양 직사광선 있는 '옥외'에서만 0.1 가중치로 포함됨 (옥내·그늘 제외!)"
        },
        {
          "sym": "HSI, WCI",
          "name": "열압박지수 · 풍랭지수",
          "unit": "%, kcal/m²·hr",
          "warn": "HSI > 100%면 증발 한계 초과(열사병 위험). WCI 1,400 이상 노출 피부 동상 위험"
        }
      ],
      "unit_check": "가중치 합 0.7 + 0.3 = 1.0 (옥내), 0.7 + 0.2 + 0.1 = 1.0 (옥외) → ℃ 유지",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w07_heat_balance_wbgt.html",
        "fallback_svg": "../../figures/w07_wbgt.svg",
        "media_slot": "w07/w07_heat_balance_wbgt.mp4",
        "media_available": null
      },
      "worked_example": {
        "prompt": "철강 주물공장에서 건구온도 Ta = 32℃, 자연습구온도 Tnwb = 30℃, 흑구온도 Tg = 34℃로 측정되었다. (1) 옥내 WBGT, (2) 태양광선 있는 옥외 WBGT, (3) 불쾌지수(DI)와 Oxford(WD) 지수는?",
        "steps": [
          "(1) 옥내(태양광선 없음): WBGT = 0.7 × 30 + 0.3 × 34 = 21.0 + 10.2 = 31.2℃ (Ta 미사용!)",
          "(2) 옥외(태양광선 있음): WBGT = 0.7 × 30 + 0.2 × 34 + 0.1 × 32 = 21.0 + 6.8 + 3.2 = 31.0℃",
          "(3) 불쾌지수 DI = 0.72 × (32 + 30) + 40.6 = 85.2 (전원 불쾌) · Oxford WD = 0.85 × 30 + 0.15 × 32 = 30.3℃"
        ],
        "verify_expr": "round(0.7 * 30 + 0.3 * 34, 1) == 31.2 and round(0.7 * 30 + 0.2 * 34 + 0.1 * 32, 1) == 31.0 and round(0.72 * (32 + 30) + 40.6, 1) == 85.2 and round(0.85 * 30 + 0.15 * 32, 1) == 30.3"
      },
      "traps": [
        "'옥외(태양광선이 내리쬐지 않는 장소)'는 옥외라는 단어에 속지 말고 옥내 공식(0.7Tnwb + 0.3Tg)을 적용!",
        "옥외 WBGT에서 흑구(0.2)와 건구(0.1)의 계수를 뒤바꾼 선지(0.2Ta + 0.1Tg)가 최빈출 함정",
        "고열 계속작업 WBGT 노출기준(고시): 경작업 30.0℃, 중등작업 28.0℃, 중작업 26.7℃"
      ],
      "week": 7,
      "chapter_title": "물리적 유해인자 II — 온열·기압·방사선·조명",
      "part": "Part II. 유해인자와 건강영향",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    },
    {
      "id": "w07_pressure_decompression",
      "category": "소음·물리",
      "title": "수심 작용압 · 절대압(1+h/10) · 돌턴 분압 · 헨리의 법칙(감압병)",
      "question": "수심 30 m 잠수부가 왜 3기압이 아니라 4기압을 받고, 급상승하면 혈관에 왜 질소 기포가 터질까?",
      "usage": "잠수·잠함 작업의 작용압·절대압, 혼합기체의 성분별 분압(돌턴), 혈액 내 질소 용해도와 감압병 기전(헨리)을 계산·설명할 때",
      "mode": [
        "이해",
        "암기"
      ],
      "priority": 1,
      "source_tags": [
        "슬라이드",
        "교재",
        "quiz"
      ],
      "stats": {
        "unique_q": 18,
        "total_appearances": 33,
        "last_year": 2020
      },
      "cross_refs": [
        "w07_heat_balance_wbgt",
        "w09_gas_continuity_reynolds"
      ],
      "formula_parts": [
        {
          "kind": "term",
          "text": "P절대 = ",
          "term": "abs_p"
        },
        {
          "kind": "const",
          "text": "1",
          "term": "abs_p",
          "blank": "1"
        },
        {
          "kind": "sym",
          "text": " + "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "term",
              "text": "h",
              "term": "abs_p"
            }
          ],
          "den": [
            {
              "kind": "const",
              "text": "10",
              "term": "abs_p",
              "blank": "10"
            }
          ]
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "pᵢ = xᵢ · P",
          "term": "dalton"
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "C = k_H · p",
          "term": "henry"
        }
      ],
      "formula_terms": [
        {
          "term": "abs_p",
          "label": "절대압 = 대기압(1) + 수압(h/10)",
          "kind": "암기",
          "note": "수심 10 m 내려갈 때마다 수압 +1 atm 증가! 절대압은 반드시 해수면 대기압 +1 atm을 더한다"
        },
        {
          "term": "dalton",
          "label": "돌턴 분압법칙 pᵢ = xᵢ·P",
          "kind": "이해",
          "note": "전체 압력 P가 4배 되면 질소(79%)·산소(21%)의 분압도 각각 4배 → 4 atm 이상에서 질소마취!"
        },
        {
          "term": "henry",
          "label": "헨리의 법칙 C = k_H·p",
          "kind": "이해",
          "note": "액체(혈액·지방)에 녹는 기체량은 분압에 비례. 질소는 지방 용해도가 물의 5배!"
        },
        {
          "term": "decomp",
          "label": "급감압 → 과포화 기포(감압병)",
          "kind": "이해",
          "note": "탄산음료 뚜껑을 확 여는 것과 동일! 단계적 감압·He-O₂ 혼합가스·재가압(산소흡입)으로 예방·치료"
        }
      ],
      "variables": [
        {
          "sym": "h",
          "name": "수심",
          "unit": "m",
          "warn": "10 m 당 약 1 atm (정밀값 담수 10.33 m, 해수 약 10 m → 기사시험은 10 m 기준)"
        },
        {
          "sym": "P절대, P작용",
          "name": "절대압 · 작용압(게이지압)",
          "unit": "atm",
          "warn": "수심 30 m: 작용압 = 3 atm, 절대압 = 4 atm (문제 질문 단어 필수 확인!)"
        },
        {
          "sym": "pᵢ, xᵢ",
          "name": "기체 분압 · 부피분율",
          "unit": "mmHg (atm), 무차원",
          "warn": "1 atm = 760 mmHg. 산소 21% → 159.6 mmHg, 6% → 45.6 mmHg(의식상실·치사)"
        },
        {
          "sym": "C, k_H",
          "name": "혈액 용해농도 · 헨리상수",
          "unit": "mol/L, mol/(L·atm)",
          "warn": "헬륨(He)은 질소보다 지방 용해도가 낮고 배출속도가 빨라 심해 잠수에 유리"
        }
      ],
      "unit_check": "1 atm + (m / 10 m·atm⁻¹) = atm  ·  pᵢ = (부피비) × 760 mmHg = mmHg",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w07_pressure_decompression.html",
        "fallback_svg": "../../figures/w07_pressure.svg",
        "media_slot": "w07/w07_pressure_decompression.mp4",
        "media_available": null
      },
      "worked_example": {
        "prompt": "(1) 잠수부가 해저 30 m에서 작업할 때 작용압과 절대압(atm), 질소(79%) 분압(atm)은? (2) 1기압(760 mmHg)에서 산소 농도가 6%일 때 산소분압(mmHg)은?",
        "steps": [
          "(1) 작용압(수압) = h / 10 = 30 / 10 = 3.0 atm · 절대압 = 1 + 30 / 10 = 4.0 atm",
          "(1) 돌턴의 분압법칙: 질소 분압 p_N2 = 0.79 × 4.0 = 3.16 atm (4 atm 이상 구간 → 질소마취 주의!)",
          "(2) 산소분압 p_O2 = 0.06 × 760 = 45.6 mmHg (약 45 mmHg 이하 → 즉각 의식상실·사망 위험)"
        ],
        "verify_expr": "round(1 + 30 / 10, 1) == 4.0 and round(0.79 * 4, 2) == 3.16 and round(0.06 * 760, 1) == 45.6"
      },
      "traps": [
        "수심 30 m '절대압'을 물었는데 대기압 +1을 빼먹고 '3기압'(작용압)을 고르는 실수가 1위 오답!",
        "고압환경 호흡용 인공혼합가스는 질소 대신 '헬륨(He)'을 섞는다 (아르곤 X, 마취작용 적어 심해 유리!)",
        "감압병 발생 시 응급처치: 즉시 원래의 고압환경(재가압 챔버)으로 복귀시킨 뒤 천천히 감압 + 말기 순수 산소 흡입"
      ],
      "week": 7,
      "chapter_title": "물리적 유해인자 II — 온열·기압·방사선·조명",
      "part": "Part II. 유해인자와 건강영향",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    },
    {
      "id": "w07_radiation_dose_decay",
      "category": "소음·물리",
      "title": "방사선 선량(Gy·Sv) · 방사능(Ci·Bq) · 반감기 · 반가층(HVL) 차폐",
      "question": "같은 1 Gy를 맞아도 α선은 왜 20배나 위험하고, 납판 HVL 3장을 끼우면 방사선은 왜 1/8로 꺾일까?",
      "usage": "흡수·등가·유효선량(w_R, w_T) 단위 환산, 방사능(Ci↔Bq), 방사성 붕괴 반감기 및 반가층(HVL) 차폐 두께를 계산할 때",
      "mode": [
        "이해",
        "암기"
      ],
      "priority": 1,
      "source_tags": [
        "슬라이드",
        "교재",
        "quiz"
      ],
      "stats": {
        "unique_q": 16,
        "total_appearances": 25,
        "last_year": 2020
      },
      "cross_refs": [
        "w07_inverse_square_light_od",
        "w11_bei_half_life_wipe"
      ],
      "formula_parts": [
        {
          "kind": "term",
          "text": "H = D · ",
          "term": "dose_wt"
        },
        {
          "kind": "const",
          "text": "w_R",
          "term": "dose_wt",
          "blank": "w_R"
        },
        {
          "kind": "sep",
          "text": "  ·  "
        },
        {
          "kind": "term",
          "text": "E = ∑(w_T·H_T)",
          "term": "dose_wt"
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "A = ",
          "term": "activity"
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "const",
              "text": "0.693",
              "term": "activity",
              "blank": "0.693"
            }
          ],
          "den": [
            {
              "kind": "term",
              "text": "T½",
              "term": "halflife"
            }
          ]
        },
        {
          "kind": "term",
          "text": " N",
          "term": "activity"
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "I = I₀(",
          "term": "hvl"
        },
        {
          "kind": "const",
          "text": "1/2",
          "term": "hvl",
          "blank": "1/2"
        },
        {
          "kind": "term",
          "text": ")",
          "term": "hvl"
        },
        {
          "kind": "sup",
          "text": "x / HVL",
          "term": "hvl"
        }
      ],
      "formula_terms": [
        {
          "term": "dose_wt",
          "label": "등가선량 H=D·w_R · 유효선량 E=∑w_TH_T",
          "kind": "암기",
          "note": "방사선가중치 w_R: X·γ·β = 1, α선 = 20! 구단위 환산: 1 Gy = 100 rad, 1 Sv = 100 rem"
        },
        {
          "term": "activity",
          "label": "방사능 1 Ci = 3.7×10¹⁰ Bq",
          "kind": "암기",
          "note": "1 Bq = 초당 1회 붕괴(dps). 붕괴상수 λ = ln(2)/T½ = 0.693/T½"
        },
        {
          "term": "halflife",
          "label": "반감기 N(t) = N₀(1/2)^(t/T½)",
          "kind": "이해",
          "note": "반감기 n회 경과 → 잔존량 (1/2)ⁿ (1회 50%, 2회 25%, 3회 12.5%, 10회 약 0.1%)"
        },
        {
          "term": "hvl",
          "label": "반가층 차폐 I = I₀(1/2)^(x/HVL)",
          "kind": "이해",
          "note": "선량률을 정확히 절반으로 줄이는 차폐 두께 = HVL. HVL 3장 = 1/8, 10장 ≈ 1/1,024"
        }
      ],
      "variables": [
        {
          "sym": "D",
          "name": "흡수선량",
          "unit": "Gy (= J/kg)",
          "warn": "1 Gy = 100 rad (1 rad = 100 erg/g). 물리적 흡수 에너지 자체"
        },
        {
          "sym": "H, E",
          "name": "등가선량 · 유효선량",
          "unit": "Sv",
          "warn": "1 Sv = 100 rem. α선은 외부피폭 투과력은 약하나 내부피폭 시 w_R=20으로 치명적!"
        },
        {
          "sym": "A",
          "name": "방사능",
          "unit": "Bq (Ci)",
          "warn": "1 Ci = 3.7×10¹⁰ Bq (라듐 1 g의 초당 붕괴수)"
        },
        {
          "sym": "T½, HVL",
          "name": "반감기 · 반가층",
          "unit": "시간(일·년), cm",
          "warn": "HVL = 0.693 / μ (μ: 선감쇠계수). 1/10가층 TVL ≈ 3.32 × HVL"
        }
      ],
      "unit_check": "D = J/kg = Gy · H = Gy × (무차원 w_R) = Sv · (1/2)^(cm/cm) = 무차원 투과비",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w07_radiation_dose_decay.html",
        "fallback_svg": "../../figures/w07_radiation.svg",
        "media_slot": "w07/w07_radiation_dose_decay.mp4",
        "media_available": null
      },
      "worked_example": {
        "prompt": "(1) α선(w_R = 20)에 0.5 mGy 피폭 시 등가선량(mSv)은? (2) 반감기 8일, 초기 160 MBq인 선원의 24일 후 잔존 방사능은? (3) 반가층 HVL = 1.2 cm 납판 3.6 cm 차폐 후 투과율(%)은?",
        "steps": [
          "(1) 등가선량 H = D × w_R = 0.5 mGy × 20 = 10.0 mSv (= 1.0 rem)",
          "(2) 반감기 횟수 n = 24 / 8 = 3회 → 잔존 방사능 A = 160 × (1/2)³ = 160 / 8 = 20.0 MBq",
          "(3) 반가층 장수 n = 3.6 / 1.2 = 3장 → 투과율 I/I₀ = (1/2)³ × 100 = 12.5% (87.5% 차폐)"
        ],
        "verify_expr": "round(0.5 * 20, 1) == 10.0 and round(160 * pow(0.5, 24 / 8), 1) == 20.0 and round(pow(0.5, 3.6 / 1.2) * 100, 1) == 12.5"
      },
      "traps": [
        "SI ↔ 구단위 100배 환산 혼동: 1 Gy = 100 rad, 1 Sv = 100 rem (1,000배 아님!)",
        "방사선 외부피폭 3원칙: 시간(단축) · 거리(이격, 역제곱) · 차폐(HVL) — '발생량 감소'는 선원 자체 붕괴율이라 제어 불가",
        "피부 투과력은 X·γ선 > β선 > α선 순이지만, 내부피폭 생물학적 위험도(w_R)는 α선(20)이 압도적 1위!"
      ],
      "week": 7,
      "chapter_title": "물리적 유해인자 II — 온열·기압·방사선·조명",
      "part": "Part II. 유해인자와 건강영향",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    },
    {
      "id": "w07_inverse_square_light_od",
      "category": "소음·물리",
      "title": "역제곱 법칙(방사선·조도) · 평균조도 · 휘도비(≤3) · 광학밀도(OD)",
      "question": "선원·전구에서 거리가 3배 멀어지면 세기가 왜 1/9이 되고, 레이저 보안경 OD 4는 빛을 몇 분의 1로 줄일까?",
      "usage": "점선원 방사선 거리감쇠, 점광원 조도(E=I/d²)와 평균조도(Φ/A), 작업장 조도·휘도비 기준, 레이저 보안경 광학밀도(OD)를 계산할 때",
      "mode": [
        "이해",
        "암기"
      ],
      "priority": 1,
      "source_tags": [
        "슬라이드",
        "교재",
        "quiz"
      ],
      "stats": {
        "unique_q": 17,
        "total_appearances": 29,
        "last_year": 2021
      },
      "cross_refs": [
        "w06_db_addition",
        "w07_radiation_dose_decay"
      ],
      "formula_parts": [
        {
          "kind": "term",
          "text": "I₂ = I₁",
          "term": "invsq"
        },
        {
          "kind": "sym",
          "text": " · ("
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "term",
              "text": "r₁",
              "term": "invsq"
            }
          ],
          "den": [
            {
              "kind": "term",
              "text": "r₂",
              "term": "invsq"
            }
          ]
        },
        {
          "kind": "sym",
          "text": ")"
        },
        {
          "kind": "sup",
          "text": "2",
          "term": "invsq",
          "blank": "2"
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "E = ",
          "term": "illum"
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "term",
              "text": "I",
              "term": "illum"
            }
          ],
          "den": [
            {
              "kind": "term",
              "text": "d²",
              "term": "illum"
            }
          ]
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "term",
              "text": "Φ",
              "term": "illum"
            }
          ],
          "den": [
            {
              "kind": "term",
              "text": "A",
              "term": "illum"
            }
          ]
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "OD = ",
          "term": "od"
        },
        {
          "kind": "const",
          "text": "log₁₀",
          "term": "od",
          "blank": "log₁₀"
        },
        {
          "kind": "term",
          "text": "(I₀ / I)",
          "term": "od"
        }
      ],
      "formula_terms": [
        {
          "term": "invsq",
          "label": "역제곱 법칙 I₂ = I₁(r₁/r₂)²",
          "kind": "이해",
          "note": "방사선·빛 다발이 거리 2배 → 4칸(1/4), 거리 3배 → 9칸(1/9) 면적으로 퍼지기 때문!"
        },
        {
          "term": "illum",
          "label": "조도 E = I/d² = Φ/A [lux]",
          "kind": "암기",
          "note": "광도 I(cd), 광속 Φ(lm), 조도 E(lux = lm/m²). 1 fc ≈ 10.76(≈10.8) lux"
        },
        {
          "term": "lumratio",
          "label": "작업면 조도 & 휘도비 ≤ 3 : 1",
          "kind": "암기",
          "note": "작업면:인접주위 ≤ 3:1, 작업면:어두운 원거리 ≤ 10:1. 법정 최저조도: 초정밀 750·정밀 300·보통 150·기타 75 lux"
        },
        {
          "term": "od",
          "label": "광학밀도 OD = log₁₀(I₀/I)",
          "kind": "이해",
          "note": "OD가 +1 늘 때마다 레이저 투과 에너지 1/10배! (OD 3 → 10⁻³ = 0.1%, OD 4 → 10⁻⁴ = 0.01%)"
        }
      ],
      "variables": [
        {
          "sym": "I₁, I₂",
          "name": "거리 r₁, r₂의 방사선 세기",
          "unit": "mSv/h (또는 W/m²)",
          "warn": "점선원 기준. 거리를 2배만 늘려도 피폭량이 25%로 급감!"
        },
        {
          "sym": "E, I, Φ",
          "name": "조도 · 광도 · 광속",
          "unit": "lux, cd, lm",
          "warn": "1 cd 광원이 1 sr 입체각으로 내는 광속 = 1 lm · 1 m²에 1 lm = 1 lux (1 fc ≈ 10.8 lux)"
        },
        {
          "sym": "L",
          "name": "휘도 (눈이 느끼는 밝기)",
          "unit": "cd/m² (nit)",
          "warn": "작업물과 주변의 휘도비가 3:1을 넘으면 눈부심·시각피로 급증"
        },
        {
          "sym": "OD",
          "name": "광학밀도 (Optical Density)",
          "unit": "무차원",
          "warn": "레이저 보안경은 반드시 해당 파장(nm)에 맞는 OD 등급을 선택해야 함"
        }
      ],
      "unit_check": "E = Φ/A = lm / m² = lux  ·  OD = log₁₀((W/cm²) / (W/cm²)) = 무차원",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w07_inverse_square_light_od.html",
        "fallback_svg": "../../figures/w07_lighting.svg",
        "media_slot": "w07/w07_inverse_square_light_od.mp4",
        "media_available": null
      },
      "worked_example": {
        "prompt": "(1) 방사선원 1 m 지점 선량률이 36 mSv/h일 때 3 m 지점 선량률은? (2) 광도 1,200 cd 전구 아래 2 m 작업면 조도(lux)는? (3) 입사 레이저를 0.01%(10⁻⁴)만 투과시키는 보안경의 OD는?",
        "steps": [
          "(1) 역제곱 법칙: I₂ = 36 × (1 / 3)² = 36 / 9 = 4.0 mSv/h (거리 3배 → 1/9배)",
          "(2) 점광원 조도: E = I / d² = 1,200 / 2² = 300.0 lux (산업안전보건기준 정밀작업 300 lux 충족)",
          "(3) 광학밀도: OD = log₁₀(I₀ / I) = log₁₀(1 / 0.0001) = log₁₀(10⁴) = 4.0"
        ],
        "verify_expr": "round(36 * pow(1 / 3, 2), 1) == 4.0 and round(1200 / pow(2, 2), 1) == 300.0 and round(log10(1 / 0.0001), 1) == 4.0"
      },
      "traps": [
        "빛 단위 4형제 혼동: 광도=cd(촉광), 광속=lm(루멘), 조도=lux(lm/m²), 휘도=cd/m²(nit·Lambert)",
        "산업안전보건법 최저조도 암기(750 / 300 / 150 / 75 lux) — 초정밀 1,000·정밀 500·기타 50으로 변형한 오답 선지 주의!",
        "광학밀도 OD는 로그 눈금이므로 OD 2 → OD 4는 차단이 2배가 아니라 100배(10² → 10⁴) 강해진다!"
      ],
      "week": 7,
      "chapter_title": "물리적 유해인자 II — 온열·기압·방사선·조명",
      "part": "Part II. 유해인자와 건강영향",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    },
    {
      "id": "w09_pitot_tp_sp_vp",
      "category": "환기·유체",
      "title": "전압·정압·동압 (TP = SP + VP) · 피토관 유속",
      "question": "송풍기 앞에서는 정압이 음수인데 동압은 왜 항상 양수일까?",
      "usage": "덕트 내 피토관으로 전압(TP)·정압(SP)·동압(VP)을 측정해 공기 유속(v)과 송풍기 정압(FSP)을 산출할 때",
      "mode": [
        "이해",
        "암기"
      ],
      "priority": 1,
      "source_tags": [
        "슬라이드",
        "교재",
        "quiz"
      ],
      "stats": {
        "unique_q": 45,
        "total_appearances": 58,
        "last_year": 2020
      },
      "cross_refs": [
        "w09_continuity",
        "w10_hood_sp",
        "w10_fan_power"
      ],
      "formula_parts": [
        {
          "kind": "term",
          "text": "TP",
          "term": "tp"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "term",
          "text": "SP",
          "term": "sp"
        },
        {
          "kind": "sym",
          "text": " + "
        },
        {
          "kind": "term",
          "text": "VP",
          "term": "vp"
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "v",
          "term": "vel"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "const",
          "text": "4.043",
          "term": "vel",
          "blank": "4.043"
        },
        {
          "kind": "term",
          "text": " √VP",
          "term": "vp"
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "VP",
          "term": "vp"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "term",
              "text": "γ · v²",
              "term": "vel"
            }
          ],
          "den": [
            {
              "kind": "const",
              "text": "2g",
              "term": "vp",
              "blank": "2g"
            }
          ]
        }
      ],
      "formula_terms": [
        {
          "term": "tp",
          "label": "TP (전압)",
          "kind": "이해",
          "note": "흐름을 정면으로 받는 피토관 끝단 압력 = 정압 + 동압"
        },
        {
          "term": "sp",
          "label": "SP (정압)",
          "kind": "이해",
          "note": "덕트 벽면에 수직 작용. 송풍기 흡입측은 음(−), 토출측은 양(+)"
        },
        {
          "term": "vp",
          "label": "VP (동압·속도압)",
          "kind": "이해",
          "note": "운동에너지(½ρv²). 유속 방향 에너지라 흡입·토출 무관하게 항상 양(+)"
        },
        {
          "term": "vel",
          "label": "4.043 √VP",
          "kind": "암기",
          "note": "표준공기(21℃, γ=1.2 kgf/m³)에서 VP[mmH₂O] → v[m/s] 환산 상수"
        }
      ],
      "variables": [
        {
          "sym": "TP",
          "name": "전압 (Total Pressure)",
          "unit": "mmH₂O",
          "warn": "흡입측에서는 TP도 음수가 될 수 있음 (예: SP −64.5, VP +33 → TP −31.5)"
        },
        {
          "sym": "SP",
          "name": "정압 (Static Pressure)",
          "unit": "mmH₂O",
          "warn": "송풍기 앞(빨아들임) = 음압(−), 송풍기 뒤(밀어냄) = 양압(+)"
        },
        {
          "sym": "VP",
          "name": "동압·속도압 (Velocity Pressure)",
          "unit": "mmH₂O",
          "warn": "항상 양(+). VP = TP − SP. 덕트가 좁아지면 VP↑, SP↓"
        },
        {
          "sym": "v",
          "name": "덕트 내 유속",
          "unit": "m/s",
          "warn": "온도가 21℃가 아니면 비중량 γ를 보정한 뒤 √(2g·VP/γ) 사용"
        }
      ],
      "unit_check": "√((m/s² × kgf/m²) / (kgf/m³)) = √(m²/s²) = m/s",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w09_pitot_tp_sp_vp.html",
        "fallback_svg": "../../figures/w09_duct_pressures.svg",
        "media_slot": "w09/w09_pitot_manometer.mp4",
        "media_available": null
      },
      "worked_example": {
        "prompt": "직경 150 mm 덕트 흡입측에서 SP = −64.5 mmH₂O, TP = −31.5 mmH₂O일 때 공기 유속(m/s)은? (표준공기)",
        "steps": [
          "동압 계산: VP = TP − SP = (−31.5) − (−64.5) = +33.0 mmH₂O (항상 양수!)",
          "유속 환산: v = 4.043 × √33.0 = 4.043 × 5.745 = 23.2 m/s",
          "검산: VP ≈ v²/16 = 23.2² / 16 ≈ 33.6 mmH₂O (근사 일치)"
        ],
        "verify_expr": "round(4.043 * sqrt(-31.5 - (-64.5)), 1) == 23.2"
      },
      "traps": [
        "흡입측에서 SP = −64.5, TP = −31.5일 때 뺄셈 부호 실수로 VP를 음수로 계산하는 함정 → VP는 무조건 양수!",
        "송풍기 정압 FSP = (SP출구 − SP입구) − VP입구 (입구 동압을 뺀다는 점이 단골 기출)",
        "고온(예: 65℃) 공기라면 γ = 1.293 × 273/(273+t)로 비중량을 먼저 보정해야 함"
      ],
      "week": 9,
      "chapter_title": "산업환기 I — 유체역학·전체환기",
      "part": "Part III. 작업환경 관리",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    },
    {
      "id": "w09_dilution_derivation",
      "category": "환기·유체",
      "title": "희석환기식 5단계 유도 (유기용제 전체환기량)",
      "question": "희석환기식 24.1·S·G·K×10⁶ / (M·TLV)에서 비중 S와 24.1은 왜 곱할까?",
      "usage": "작업장 내 증발하는 액체 유기용제를 노출기준(TLV) 이하로 희석하기 위한 전체환기 필요환기량(Q)을 산출할 때",
      "mode": [
        "이해",
        "암기"
      ],
      "priority": 1,
      "source_tags": [
        "슬라이드",
        "교재",
        "quiz"
      ],
      "stats": {
        "unique_q": 12,
        "total_appearances": 18,
        "last_year": 2020
      },
      "cross_refs": [
        "w09_pitot_tp_sp_vp",
        "w02_ppm_mgm3",
        "w03_mixture_ei"
      ],
      "formula_parts": [
        {
          "kind": "term",
          "text": "Q",
          "term": "flow"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "const",
              "text": "24.1",
              "term": "molvol",
              "blank": "24.1"
            },
            {
              "kind": "sym",
              "text": " · "
            },
            {
              "kind": "term",
              "text": "S",
              "term": "s_grav"
            },
            {
              "kind": "sym",
              "text": " · "
            },
            {
              "kind": "term",
              "text": "G",
              "term": "g_liq"
            },
            {
              "kind": "sym",
              "text": " · "
            },
            {
              "kind": "const",
              "text": "K",
              "term": "k_safe",
              "blank": "K"
            },
            {
              "kind": "const",
              "text": " × 10⁶",
              "term": "tlv",
              "blank": "10⁶"
            }
          ],
          "den": [
            {
              "kind": "term",
              "text": "M",
              "term": "m_mol"
            },
            {
              "kind": "sym",
              "text": " · "
            },
            {
              "kind": "term",
              "text": "TLV",
              "term": "tlv"
            }
          ]
        }
      ],
      "formula_terms": [
        {
          "term": "s_grav",
          "label": "① ×S (액체 → 질량)",
          "kind": "이해",
          "note": "액체 사용량 G(L/min)에 비중 S(kg/L)를 곱해야 질량(kg/min)이 됨. 이미 kg으로 주면 S 불필요!"
        },
        {
          "term": "m_mol",
          "label": "② ÷M (질량 → 몰수)",
          "kind": "이해",
          "note": "질량을 분자량 M(g/mol)으로 나누면 1분당 증발하는 기체 몰수(mol/min)"
        },
        {
          "term": "molvol",
          "label": "③ ×24.1 (몰 → 증기 부피)",
          "kind": "암기",
          "note": "상온(21℃, 1기압) 기체 1몰 부피 24.1 L/mol을 곱해 순수 증기 부피로 변환"
        },
        {
          "term": "tlv",
          "label": "④ ÷TLV ×10⁶ (희석 공기)",
          "kind": "이해",
          "note": "순수 증기를 TLV(ppm = 10⁻⁶) 농도로 묽히려면 증기 부피 ÷ (TLV×10⁻⁶) 만큼 공기 필요"
        },
        {
          "term": "k_safe",
          "label": "⑤ ×K (안전계수 3~10)",
          "kind": "암기",
          "note": "실내 공기가 완전 혼합되지 않는 단락·정체와 독성을 보정 (보통 3·5·10)"
        }
      ],
      "variables": [
        {
          "sym": "Q",
          "name": "필요 전체환기량",
          "unit": "m³/min",
          "warn": "G가 L/hr이면 Q도 m³/hr로 나오므로 분당(m³/min)을 물으면 반드시 ÷60!"
        },
        {
          "sym": "S",
          "name": "액체 비중",
          "unit": "무차원 (kg/L)",
          "warn": "사용량 G를 부피(L)로 줄 때만 곱함! 질량(kg, g)으로 주면 비중 S를 곱하면 오답"
        },
        {
          "sym": "G",
          "name": "액체 용제 사용량",
          "unit": "L/min",
          "warn": "혼합 용제면 (전체 사용량 × 대상 성분 함유율)로 먼저 분리"
        },
        {
          "sym": "M",
          "name": "분자량",
          "unit": "g/mol",
          "warn": "21℃ 표준공기 몰부피 24.1 L/mol과 짝 (25℃ 농도환산 24.45와 구분)"
        },
        {
          "sym": "TLV",
          "name": "노출기준",
          "unit": "ppm",
          "warn": "Q ∝ 1/TLV → 독성이 강한 저TLV 물질(예: 벤젠 0.5 ppm)은 환기량이 폭증해 전체환기 불가!"
        },
        {
          "sym": "K",
          "name": "안전(혼합)계수",
          "unit": "무차원 (3~10)",
          "warn": "혼합 불량·고독성일수록 큰 K 적용"
        }
      ],
      "unit_check": "(L/mol) × (kg/L) × (L/min) / (g/mol) × 10⁶ = 10³ L/min = m³/min",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w09_dilution_derivation.html",
        "fallback_svg": "../../figures/w09_dilution_balance.svg",
        "media_slot": "w09/w09_dilution_vapor.mp4",
        "media_available": null
      },
      "worked_example": {
        "prompt": "MEK(분자량 72.06, 비중 0.805, TLV 200 ppm)가 시간당 5 L(5 L/hr)로 증발하는 작업장에 안전계수 K=2를 적용할 때 필요 전체환기량(m³/min)은? (21℃, 1기압)",
        "steps": [
          "시간당→분당 환산: G = 5 L/hr ÷ 60 = 0.08333 L/min",
          "5단계 공식 대입: Q = (24.1 × 0.805 × 0.08333 × 2 × 10⁶) / (72.06 × 200)",
          "계산: Q = 3,233,417 / 14,412 = 224.4 ≈ 224 m³/min"
        ],
        "verify_expr": "round((24.1 * 0.805 * (5/60) * 2 * 10**6) / (72.06 * 200), 0) == 224"
      },
      "traps": [
        "단위 함정 1위: 문제에서 G를 L/hr로 주고 답을 m³/min으로 요구할 때 ÷60 누락!",
        "단위 함정 2위: 사용량을 이미 질량(kg/hr, g/hr)으로 주었는데 비중 S까지 또 곱하는 실수!",
        "전체환기 적용 4대 조건(저독성 TLV≥500 ppm · 소량 균일 · 분산 발생 · 작업자 이격) — 벤젠처럼 TLV가 낮으면 Q가 감당 불가"
      ],
      "week": 9,
      "chapter_title": "산업환기 I — 유체역학·전체환기",
      "part": "Part III. 작업환경 관리",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    },
    {
      "id": "w09_gas_continuity_reynolds",
      "category": "환기·유체",
      "title": "이상기체·압력환산·밀도보정(df) · 연속방정식 · 레이놀즈수(Re)",
      "question": "덕트 직경이 절반으로 줄면 유속은 왜 4배가 되고, 공기는 언제 난류가 될까?",
      "usage": "온도·기압이 표준상태(21℃, 760 mmHg)와 다른 현장의 공기 밀도보정, 덕트 직경 변화에 따른 유속 계산, 층류/난류 판정 시",
      "mode": [
        "이해",
        "암기"
      ],
      "priority": 1,
      "source_tags": [
        "슬라이드",
        "교재",
        "quiz"
      ],
      "stats": {
        "unique_q": 21,
        "total_appearances": 34,
        "last_year": 2022
      },
      "cross_refs": [
        "w09_pitot_tp_sp_vp",
        "w10_duct_friction_32x",
        "w02_ppm_mgm3"
      ],
      "formula_parts": [
        {
          "kind": "term",
          "text": "df",
          "term": "df"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "const",
              "text": "294",
              "term": "temp",
              "blank": "294"
            }
          ],
          "den": [
            {
              "kind": "term",
              "text": "273 + t",
              "term": "temp"
            }
          ]
        },
        {
          "kind": "sym",
          "text": " · "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "term",
              "text": "P",
              "term": "pres"
            }
          ],
          "den": [
            {
              "kind": "const",
              "text": "760",
              "term": "pres",
              "blank": "760"
            }
          ]
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "term",
              "text": "v₂",
              "term": "vel"
            }
          ],
          "den": [
            {
              "kind": "term",
              "text": "v₁",
              "term": "vel"
            }
          ]
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "term",
              "text": "D₁²",
              "term": "diam"
            }
          ],
          "den": [
            {
              "kind": "term",
              "text": "D₂²",
              "term": "diam"
            }
          ]
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "Re",
          "term": "re"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "term",
              "text": "ρ · v · D",
              "term": "re"
            }
          ],
          "den": [
            {
              "kind": "term",
              "text": "μ",
              "term": "visc"
            }
          ]
        }
      ],
      "formula_terms": [
        {
          "term": "df",
          "label": "df (공기 밀도보정계수)",
          "kind": "암기",
          "note": "표준공기(21℃=294 K, 760 mmHg, ρ=1.2 kg/m³) 대비 실제 공기 밀도비. 고온·고지대(저기압)일수록 df < 1"
        },
        {
          "term": "pres",
          "label": "압력단위 환산 (1 atm)",
          "kind": "암기",
          "note": "1 atm = 760 mmHg = 10,332 mmH₂O = 101.325 kPa = 1.0332 kgf/cm²"
        },
        {
          "term": "diam",
          "label": "연속방정식 (D₁²/D₂²)",
          "kind": "이해",
          "note": "질량보존법칙(Q = A₁v₁ = A₂v₂). 원형 단면적 A = πD²/4이므로 직경 절반 → 단면적 1/4 → 유속 4배!"
        },
        {
          "term": "re",
          "label": "Re (레이놀즈수)",
          "kind": "암기",
          "note": "관성력/점성력 비(무차원). Re < 2,100 층류, 2,100~4,000 천이류, Re > 4,000 난류"
        }
      ],
      "variables": [
        {
          "sym": "df",
          "name": "공기 밀도보정계수",
          "unit": "무차원",
          "warn": "표준공기 기준 21℃ → 273+21 = 294 K! (0℃ 273 K와 혼동 주의)"
        },
        {
          "sym": "t, P",
          "name": "실제 온도 · 대기압",
          "unit": "℃, mmHg",
          "warn": "보일-샤를 법칙 P₁V₁/T₁ = P₂V₂/T₂에서 T는 반드시 절대온도 K = 273 + t"
        },
        {
          "sym": "v, D",
          "name": "덕트 유속 · 내경",
          "unit": "m/s, m",
          "warn": "Re 계산 시 직경 cm를 반드시 m로 환산 (예: 30 cm = 0.30 m)"
        },
        {
          "sym": "ρ, μ",
          "name": "공기밀도 · 점성계수",
          "unit": "kg/m³, kg/(s·m)",
          "warn": "표준공기 ρ=1.2 kg/m³, μ=1.85×10⁻⁵ kg/(s·m)"
        }
      ],
      "unit_check": "Re = (kg/m³ × m/s × m) / (kg/(s·m)) = 무차원",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w09_gas_continuity_reynolds.html",
        "fallback_svg": "../../figures/w09_continuity_reynolds.svg",
        "media_slot": "w09/w09_gas_continuity_reynolds.mp4",
        "media_available": null
      },
      "worked_example": {
        "prompt": "(1) 직경 30 cm 덕트에 유속 10 m/s로 표준공기(ρ=1.2 kg/m³, μ=1.85×10⁻⁵ kg/s·m)가 흐를 때 레이놀즈수 Re는? (2) 온도 5℃, 700 mmHg 공기의 밀도보정계수 df는?",
        "steps": [
          "단위 환산: D = 30 cm = 0.30 m",
          "레이놀즈수: Re = (1.2 × 10 × 0.30) / (1.85 × 10⁻⁵) = 3.6 / 0.0000185 = 194,595 ≈ 195,000 (완전 난류)",
          "밀도보정계수: df = (294 / (273 + 5)) × (700 / 760) = (294 / 278) × 0.9211 = 0.974"
        ],
        "verify_expr": "round((1.2 * 10 * 0.30) / (1.85 * pow(10, -5)), 0) == 194595 and round((294 / (273 + 5)) * (700 / 760), 3) == 0.974"
      },
      "traps": [
        "연속방정식의 근거 법칙을 '운동량 보존'이나 '에너지 보존(베르누이)'과 혼동 → 연속방정식은 질량보존의 법칙!",
        "Re 공식에서 직경 30 cm를 0.30 m로 바꾸지 않고 30을 그대로 넣어 100배 크게 계산하는 실수",
        "표준공기 밀도보정계수 df 분자는 21℃ 기준 294 K (0℃ 비중량 γ 보정 시 273 K와 구분)"
      ],
      "week": 9,
      "chapter_title": "산업환기 I — 유체역학·전체환기",
      "part": "Part III. 작업환경 관리",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    },
    {
      "id": "w09_five_ventilation_decay",
      "category": "환기·유체",
      "title": "5대 전체환기 통합틀 (폭발·열·CO₂·수분) · 농도감쇠 · ACH",
      "question": "폭발·열·CO₂·수분 환기량 공식 5개를 외우지 않고 '분모 교체' 한 틀로 끝낼 수 있을까?",
      "usage": "인화성 증기 폭발방지·현열 제거·실내 CO₂/수분 제어 환기량 산출, 발생 중단 후 농도감쇠 시간 및 시간당 환기횟수(ACH) 계산 시",
      "mode": [
        "이해",
        "암기"
      ],
      "priority": 1,
      "source_tags": [
        "슬라이드",
        "교재",
        "quiz"
      ],
      "stats": {
        "unique_q": 26,
        "total_appearances": 39,
        "last_year": 2022
      },
      "cross_refs": [
        "w09_dilution_derivation",
        "w03_mixture_ei_tlvmix"
      ],
      "formula_parts": [
        {
          "kind": "term",
          "text": "Q열",
          "term": "q_heat"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "term",
              "text": "Hs",
              "term": "q_heat"
            }
          ],
          "den": [
            {
              "kind": "const",
              "text": "0.3",
              "term": "q_heat",
              "blank": "0.3"
            },
            {
              "kind": "sym",
              "text": " · "
            },
            {
              "kind": "term",
              "text": "Δt",
              "term": "q_heat"
            }
          ]
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "Q폭발",
          "term": "q_exp"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "term",
              "text": "G·K",
              "term": "q_exp"
            }
          ],
          "den": [
            {
              "kind": "term",
              "text": "LEL",
              "term": "q_exp"
            },
            {
              "kind": "sym",
              "text": " · "
            },
            {
              "kind": "const",
              "text": "B",
              "term": "q_exp",
              "blank": "0.25"
            }
          ]
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "C",
          "term": "decay"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "term",
          "text": "C₀ · e^(−Rt/K)",
          "term": "decay"
        }
      ],
      "formula_terms": [
        {
          "term": "q_heat",
          "label": "열 제거 (Hs / 0.3Δt)",
          "kind": "암기",
          "note": "0.3 ≈ 공기 밀도(1.2) × 정압비열(0.24 kcal/kg·℃). Hs가 kcal/hr이면 Q는 m³/hr → 분당은 ÷60"
        },
        {
          "term": "q_exp",
          "label": "폭발방지 (LEL·B, B=0.25)",
          "kind": "암기",
          "note": "폭발하한(LEL)의 25%(안전계수 B=0.25) 이하로 유지. CO₂는 M/(Cs−Co)×100, 수분은 W/(γΔx)"
        },
        {
          "term": "decay",
          "label": "농도감쇠 C₀e^(−Rt/K)",
          "kind": "이해",
          "note": "발생 중단 후 지수감쇠! 감쇄시간 t = (K·V/Q)·ln(C₀/C). 여기서 R = Q/V = 환기횟수(ACH)"
        },
        {
          "term": "k_safe",
          "label": "독립(max) vs 상가(ΣQ)",
          "kind": "이해",
          "note": "혼합 유해물질이 서로 다른 장기에 작용하면 max(Q₁,Q₂), 상가작용이면 Q₁+Q₂로 합산"
        }
      ],
      "variables": [
        {
          "sym": "Hs, Δt",
          "name": "현열부하 · 실내외 온도차",
          "unit": "kcal/hr, ℃",
          "warn": "정압비열 0.3 kcal/m³·℃ 사용 시 m³/hr로 산출되므로 m³/min 요구 시 ÷60"
        },
        {
          "sym": "LEL, B",
          "name": "폭발하한 · 안전율",
          "unit": "%, 무차원",
          "warn": "폭발방지는 보통 LEL의 25% 이하(B=0.25, 또는 안전계수 C=4~10)"
        },
        {
          "sym": "Cs, Co",
          "name": "실내 허용 · 외기 CO₂ 농도",
          "unit": "%",
          "warn": "외기 농도 Co(약 0.03~0.04%) 차감 필수! % 단위이므로 분자에 ×100"
        },
        {
          "sym": "R (ACH)",
          "name": "시간당 환기횟수 (Q/V)",
          "unit": "회/hr",
          "warn": "추적가스 감쇠 기울기로 측정: ACH = (1/t)·ln(C₁/C₂) [t는 시간 hr]"
        }
      ],
      "unit_check": "t = (m³ / (m³/min)) × 무차원 = min  |  Q열 = (kcal/hr) / (kcal/(m³·℃) × ℃) = m³/hr",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w09_five_ventilation_decay.html",
        "fallback_svg": "../../figures/w09_decay_curve.svg",
        "media_slot": "w09/w09_five_ventilation_decay.mp4",
        "media_available": null
      },
      "worked_example": {
        "prompt": "(1) 체적 1,000 m³, 유효환기량 50 m³/min인 작업장에서 오염 발생 중지 후 100 ppm이 25 ppm으로 떨어지는 시간(분)은? (2) 열부하 20,000 kcal/hr, Δt = 15℃일 때 필요환기량(m³/min)은?",
        "steps": [
          "감쇄시간: t = (V / Q유효) × ln(C₀ / C) = (1,000 / 50) × ln(100 / 25) = 20 × ln(4) = 20 × 1.3863 = 27.7 ≈ 28분",
          "열제거 환기량: Q = Hs / (0.3 × Δt) = 20,000 / (0.3 × 15) = 4,444.4 m³/hr",
          "분당 환산(÷60): 4,444.4 ÷ 60 = 74.1 ≈ 74 m³/min"
        ],
        "verify_expr": "round((1000 / 50) * log(100 / 25), 1) == 27.7 and round(20000 / (0.3 * (35 - 20)) / 60, 1) == 74.1"
      },
      "traps": [
        "감쇄시간 공식에 자연로그(ln) 대신 상용로그(log₁₀)를 넣는 실수 → 반드시 자연로그 ln(C₀/C) (또는 2.303·log₁₀)",
        "열·CO₂·수분 환기량에서 시간당(m³/hr)으로 나온 값을 분당(m³/min)으로 묻는데 ÷60을 누락하는 함정",
        "혼합물 환기량에서 '상가작용'은 합산(ΣQ), '독립작용'은 최대값(max Q) — 두 조건을 바꿔 적용하지 말 것"
      ],
      "week": 9,
      "chapter_title": "산업환기 I — 유체역학·전체환기",
      "part": "Part III. 작업환경 관리",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    },
    {
      "id": "w09_stokes_settling",
      "category": "환기·유체",
      "title": "스토크스(Stokes) 입자 침강속도 · 간편식 0.003·SG·d²",
      "question": "입자 지름이 1 μm에서 10 μm로 10배 커지면 공기 중 낙하 속도는 왜 100배 빨라질까?",
      "usage": "층류 영역(1~50 μm) 에어로졸·분진의 중력 침강속도(종말속도)를 산출해 침강실 설계 및 공기역학적 직경 개념을 이해할 때",
      "mode": [
        "이해",
        "암기"
      ],
      "priority": 1,
      "source_tags": [
        "슬라이드",
        "교재",
        "quiz"
      ],
      "stats": {
        "unique_q": 11,
        "total_appearances": 19,
        "last_year": 2021
      },
      "cross_refs": [
        "w09_gas_continuity_reynolds",
        "w02_particle_deposition"
      ],
      "formula_parts": [
        {
          "kind": "term",
          "text": "Vs",
          "term": "stokes"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "term",
              "text": "g",
              "term": "grav"
            },
            {
              "kind": "sym",
              "text": " ( "
            },
            {
              "kind": "term",
              "text": "ρp − ρa",
              "term": "sg"
            },
            {
              "kind": "sym",
              "text": " ) · "
            },
            {
              "kind": "term",
              "text": "d²",
              "term": "diam"
            }
          ],
          "den": [
            {
              "kind": "const",
              "text": "18",
              "term": "visc",
              "blank": "18"
            },
            {
              "kind": "sym",
              "text": " · "
            },
            {
              "kind": "term",
              "text": "μ",
              "term": "visc"
            }
          ]
        },
        {
          "kind": "sep",
          "text": "   ⇒   "
        },
        {
          "kind": "term",
          "text": "v(cm/s)",
          "term": "stokes"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "const",
          "text": "0.003",
          "term": "stokes",
          "blank": "0.003"
        },
        {
          "kind": "sym",
          "text": " · "
        },
        {
          "kind": "term",
          "text": "SG",
          "term": "sg"
        },
        {
          "kind": "sym",
          "text": " · "
        },
        {
          "kind": "term",
          "text": "d²",
          "term": "diam"
        }
      ],
      "formula_terms": [
        {
          "term": "diam",
          "label": "d² (직경의 제곱 비례)",
          "kind": "이해",
          "note": "중력(질량∝d³)과 점성항력(∝d)이 균형을 이루므로 종말속도는 d³/d = d²에 비례! 직경 2배→4배, 10배→100배"
        },
        {
          "term": "sg",
          "label": "ρp − ρa / SG (밀도차·비중)",
          "kind": "이해",
          "note": "입자와 공기의 밀도차에 정비례(공기 밀도 ρa≪ρp라 무시 가능). 무거운 납 분진이 훨씬 빨리 가라앉음"
        },
        {
          "term": "visc",
          "label": "18μ (공기 점성계수 반비례)",
          "kind": "암기",
          "note": "공기의 점성이 클수록 저항이 커져 침강속도 감소. 분모 상수 18은 구형 입자 층류 항력계수에서 유도"
        },
        {
          "term": "stokes",
          "label": "간편식 0.003·SG·d²",
          "kind": "암기",
          "note": "1~50 μm 구형 입자 · 표준공기에서 d[μm]를 그대로 넣으면 바로 v[cm/s]가 나오는 최빈출 공식"
        }
      ],
      "variables": [
        {
          "sym": "Vs, v",
          "name": "종말 침강속도",
          "unit": "m/s (간편식: cm/s)",
          "warn": "간편식 0.003·SG·d²의 출력 단위는 m/s가 아니라 cm/s!"
        },
        {
          "sym": "d",
          "name": "입자 직경",
          "unit": "m (간편식: μm)",
          "warn": "간편식에서는 μm 수치를 환산 없이 그대로 제곱 (예: 2 μm → 2² = 4)"
        },
        {
          "sym": "SG",
          "name": "입자 비중",
          "unit": "무차원 (g/cm³)",
          "warn": "물(SG=1.0) 대비 밀도비. 공기역학적 직경은 SG=1인 구형 입자로 환산한 직경"
        },
        {
          "sym": "μ",
          "name": "공기 점성계수",
          "unit": "kg/(s·m)",
          "warn": "표준공기 μ ≈ 1.85×10⁻⁵ kg/(s·m). 온도가 오르면 기체 점성은 증가 → 침강속도 소폭 감소"
        }
      ],
      "unit_check": "(m/s² × kg/m³ × m²) / (kg/(s·m)) = m/s  |  간편식: 0.003 × SG × (μm)² → cm/s",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w09_stokes_settling.html",
        "fallback_svg": "../../figures/w09_stokes_settling.svg",
        "media_slot": "w09/w09_stokes_settling.mp4",
        "media_available": null
      },
      "worked_example": {
        "prompt": "층류영역에서 직경 2 μm, 비중(SG) 3인 입자상 물질의 침강속도(cm/s)는?",
        "steps": [
          "적용 범위 확인: d = 2 μm는 1~50 μm 층류(Stokes) 범위이므로 간편식 v = 0.003 × SG × d² 적용",
          "수치 대입: v = 0.003 × 3 × 2² = 0.003 × 3 × 4 = 0.036 cm/s",
          "물리 의미: 1 m(100 cm) 떨어지는 데 약 2,778초(46.3분) 걸리므로 오랫동안 공기 중에 부유"
        ],
        "verify_expr": "round(0.003 * 3 * pow(2, 2), 3) == 0.036"
      },
      "traps": [
        "간편식 0.003 × SG × d²에서 d를 m나 cm로 바꾸는 실수 → μm 숫자 그대로 대입하고 결과는 cm/s!",
        "선지 함정: '입자 밀도차에 반비례한다' → 틀림! 밀도차(ρp−ρa)에 정비례, 공기 점성계수(μ)에 반비례",
        "1 μm 미만 초미세입자는 공기 분자 사이 미끄럼(Cunningham 보정계수)이 커지고, 50 μm 초과는 난류항력이 되어 Stokes 식 오차 증가"
      ],
      "week": 9,
      "chapter_title": "산업환기 I — 유체역학·전체환기",
      "part": "Part III. 작업환경 관리",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    },
    {
      "id": "w10_dalla_valle",
      "category": "환기·유체",
      "title": "외부식 후드 필요환기량 (Dalla Valle) · 플랜지 · 30D vs 1D",
      "question": "외부식 후드가 30 cm에서 60 cm로 멀어지면 필요 풍량은 몇 배가 될까?",
      "usage": "자유공간 또는 작업대 위 외부식(포집형) 후드의 필요송풍량을 제어거리(x)와 플랜지 유무에 따라 산출할 때",
      "mode": [
        "이해",
        "암기"
      ],
      "priority": 1,
      "source_tags": [
        "슬라이드",
        "교재",
        "quiz"
      ],
      "stats": {
        "unique_q": 25,
        "total_appearances": 38,
        "last_year": 2022
      },
      "cross_refs": [
        "w10_slot_hood",
        "w10_hood_sp",
        "w09_pitot_tp_sp_vp"
      ],
      "formula_parts": [
        {
          "kind": "term",
          "text": "Q",
          "term": "flow"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "const",
          "text": "0.75",
          "term": "flange",
          "blank": "0.75"
        },
        {
          "kind": "sym",
          "text": " · "
        },
        {
          "kind": "term",
          "text": "Vc",
          "term": "vc"
        },
        {
          "kind": "sym",
          "text": " ( "
        },
        {
          "kind": "const",
          "text": "10",
          "term": "dist",
          "blank": "10"
        },
        {
          "kind": "term",
          "text": "x²",
          "term": "dist"
        },
        {
          "kind": "sym",
          "text": " + "
        },
        {
          "kind": "term",
          "text": "A",
          "term": "area"
        },
        {
          "kind": "sym",
          "text": " )"
        }
      ],
      "formula_terms": [
        {
          "term": "flange",
          "label": "플랜지 ×0.75 (작업대+플랜지 ×0.5)",
          "kind": "암기",
          "note": "뒤쪽 헛공기 유입을 막아 자유공간 25%, 작업대 밀착 시 50% 절감"
        },
        {
          "term": "vc",
          "label": "Vc (제어속도)",
          "kind": "이해",
          "note": "오염원 지점에서 포집에 필요한 풍속(m/s). 가스 측방 0.5, 입자 측방 1.0"
        },
        {
          "term": "dist",
          "label": "10x² (거리 제곱)",
          "kind": "이해",
          "note": "구면 표면적(4πx²≈12.6x²)에서 덕트 뒤편을 뺀 근사 → 거리 2배면 약 4배!"
        },
        {
          "term": "area",
          "label": "A (개구면적)",
          "kind": "이해",
          "note": "후드 입구 단면적(m²). x=0이면 Q=Vc·A로 연속방정식과 일치"
        }
      ],
      "variables": [
        {
          "sym": "Q",
          "name": "필요 송풍량",
          "unit": "m³/s",
          "warn": "기출이 m³/min을 물으면 반드시 ×60 (가장 흔한 함정!)"
        },
        {
          "sym": "Vc",
          "name": "제어속도",
          "unit": "m/s",
          "warn": "덕트 반송속도(15~25 m/s)와 혼동 금지"
        },
        {
          "sym": "x",
          "name": "제어거리",
          "unit": "m",
          "warn": "후드 중심이 아니라 '개구면'에서 오염원까지 거리. 유효범위 x ≤ 1.5D!"
        },
        {
          "sym": "A",
          "name": "후드 개구면적",
          "unit": "m²",
          "warn": "작업대 위(플랜지 무)는 Vc(5x²+A), 작업대+플랜지는 0.5·Vc(10x²+A)"
        }
      ],
      "unit_check": "(m/s) × (m² + m²) = m³/s  (×60 → m³/min)",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w10_dalla_valle.html",
        "fallback_svg": "../../figures/w10_dalla_valle.svg",
        "media_slot": "w10/w10_flange_smoke.mp4",
        "media_available": "media/inbox/w10/w10_flange_smoke.mp4"
      },
      "worked_example": {
        "prompt": "작업대 위 플랜지 부착 사각형 후드(A = 0.5 m²), 거리 x = 0.25 m, 제어속도 Vc = 0.5 m/s일 때 필요송풍량(m³/min)은?",
        "steps": [
          "설치 조건 확인: 작업대 밀착 + 플랜지 → Q = 0.5 × Vc × (10x² + A)",
          "초당 송풍량 대입: Q = 0.5 × 0.5 × (10 × 0.25² + 0.5) = 0.25 × 1.125 = 0.28125 m³/s",
          "분당 단위 환산(×60): Q = 0.28125 × 60 = 16.875 m³/min"
        ],
        "verify_expr": "round(0.5 * 0.5 * (10 * 0.25**2 + 0.5) * 60, 3) == 16.875"
      },
      "traps": [
        "유효범위는 후드(덕트) 직경의 1.5배(1.5D) 이내 — 빨아들이기(Exhaust)는 불과 1D 거리에서 풍속이 10%로 떨어짐(불어내기 30D와 대비!)",
        "m³/s로 나온 값에 ×60을 빠뜨린 선지(예: 0.281 vs 16.875)가 단골 오답 함정",
        "거리가 2배가 되면 10x² 항은 4배이지만 A 항이 더해져 있어 전체 Q는 정확히 4배보다 약간 작다"
      ],
      "week": 10,
      "chapter_title": "산업환기 II — 국소배기·덕트·송풍기",
      "part": "Part III. 작업환경 관리",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    },
    {
      "id": "w10_slot_canopy_enclosure",
      "category": "환기·유체",
      "title": "슬롯(Q=CLVcX) · 캐노피(1.4PHV, F₃) · 포위식(Q=VA) 후드",
      "question": "도금조 슬롯 후드에 플랜지를 붙이거나 벽에 붙이면 왜 계수 C가 5.0 → 1.6까지 줄어들까?",
      "usage": "도금조·세척조의 슬롯 후드(W/L≤0.2), 열원 위 레시버식 캐노피 후드, 부스·드래프트챔버 같은 포위식 후드의 필요송풍량 산출 시",
      "mode": [
        "이해",
        "암기"
      ],
      "priority": 1,
      "source_tags": [
        "슬라이드",
        "교재",
        "quiz"
      ],
      "stats": {
        "unique_q": 19,
        "total_appearances": 31,
        "last_year": 2022
      },
      "cross_refs": [
        "w10_dalla_valle",
        "w10_hood_ce_sp"
      ],
      "formula_parts": [
        {
          "kind": "term",
          "text": "Q슬롯",
          "term": "coef_c"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "const",
          "text": "C",
          "term": "coef_c",
          "blank": "3.7"
        },
        {
          "kind": "sym",
          "text": " · "
        },
        {
          "kind": "term",
          "text": "L",
          "term": "slot_l"
        },
        {
          "kind": "sym",
          "text": " · "
        },
        {
          "kind": "term",
          "text": "Vc",
          "term": "vc"
        },
        {
          "kind": "sym",
          "text": " · "
        },
        {
          "kind": "term",
          "text": "X",
          "term": "dist_x"
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "Q캐노피",
          "term": "canopy_p"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "const",
          "text": "1.4",
          "term": "canopy_p",
          "blank": "1.4"
        },
        {
          "kind": "sym",
          "text": " · "
        },
        {
          "kind": "term",
          "text": "P",
          "term": "canopy_p"
        },
        {
          "kind": "sym",
          "text": " · "
        },
        {
          "kind": "term",
          "text": "H",
          "term": "canopy_h"
        },
        {
          "kind": "sym",
          "text": " · "
        },
        {
          "kind": "term",
          "text": "V",
          "term": "vc"
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "Q포위",
          "term": "enc_a"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "term",
          "text": "V · A",
          "term": "enc_a"
        }
      ],
      "formula_terms": [
        {
          "term": "coef_c",
          "label": "슬롯 계수 C (4단계)",
          "kind": "암기",
          "note": "전원주 5.0(ACGIH 자유 3.7) · 3/4원주 4.1 · 1/2원주(조 가장자리/플랜지) 2.8(ACGIH 2.6, −30%) · 1/4원주 1.6"
        },
        {
          "term": "dist_x",
          "label": "L · X (선형 확산)",
          "kind": "이해",
          "note": "슬롯(W/L ≤ 0.2)은 긴 원통면(2πXL)으로 빨아들이므로 점흡입(x²)과 달리 거리 X의 1승에 비례!"
        },
        {
          "term": "canopy_p",
          "label": "캐노피 1.4PHV & F₃",
          "kind": "암기",
          "note": "열 상승기류가 0.8H만큼 확산하므로 후드 직경 F₃ = E + 0.8H, 적정 높이비 H/E ≤ 0.7"
        },
        {
          "term": "enc_a",
          "label": "포위식 Q = V·A",
          "kind": "이해",
          "note": "오염원을 둘러싸고 열린 개구면적 A만 제어하므로 외부식·캐노피 대비 필요송풍량이 가장 적고 효율 최고"
        }
      ],
      "variables": [
        {
          "sym": "C",
          "name": "슬롯 원주·플랜지 계수",
          "unit": "무차원",
          "warn": "ACGIH 기준 자유공간 3.7 vs 플랜지 2.6(약 30% 절감); 원주 4단계 5.0 / 4.1 / 2.8 / 1.6"
        },
        {
          "sym": "L, X",
          "name": "슬롯 길이 · 제어거리",
          "unit": "m",
          "warn": "슬롯 정의는 종횡비 W/L ≤ 0.2! (0.2 초과면 일반 직사각형 외부식 후드)"
        },
        {
          "sym": "P, H",
          "name": "캐노피 둘레 · 열원~후드 거리",
          "unit": "m",
          "warn": "캐노피 후드는 작업자 호흡영역이 열원 위로 들어가는 공정에는 사용 금지"
        },
        {
          "sym": "E, F₃",
          "name": "열원 크기 · 캐노피 후드 직경",
          "unit": "m",
          "warn": "F₃ = E + 0.8H (양쪽으로 0.4H씩 확대). H/E ≤ 0.7 권장"
        }
      ],
      "unit_check": "슬롯: m × (m/s) × m = m³/s (×60 → m³/min)  |  캐노피: m × m × (m/s) = m³/s",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w10_slot_canopy_enclosure.html",
        "fallback_svg": "../../figures/w10_slot_canopy.svg",
        "media_slot": "w10/w10_slot_canopy_enclosure.mp4",
        "media_available": null
      },
      "worked_example": {
        "prompt": "(1) 슬롯 길이 L = 3 m, 제어속도 Vc = 2 m/s, 거리 X = 2 m인 자유공간 무플랜지 슬롯 후드의 필요송풍량(m³/min)은? (2) 열원 직경 E = 1.2 m, 높이 H = 0.8 m일 때 권장 캐노피 직경 F₃는?",
        "steps": [
          "ACGIH 자유공간 무플랜지 슬롯: C = 3.7 적용 → Q = 3.7 × 3 × 2 × 2 = 44.4 m³/s",
          "분당 단위 환산(×60): Q = 44.4 × 60 = 2,664 m³/min",
          "캐노피 직경: F₃ = E + 0.8H = 1.2 + 0.8 × 0.8 = 1.84 m (H/E = 0.67 ≤ 0.7 적합)"
        ],
        "verify_expr": "round(3.7 * 3 * 2 * 2 * 60, 0) == 2664 and round(1.2 + 0.8 * 0.8, 2) == 1.84"
      },
      "traps": [
        "플랜지 절감률 혼동: 일반 외부식(Dalla Valle) 플랜지는 −25%(×0.75), 슬롯 후드 플랜지는 3.7→2.6으로 약 −30% 절감!",
        "슬롯 후드 판정 기준 W/L ≤ 0.2를 0.1이나 0.4로 착각하는 단골 객관식 함정",
        "m³/s로 계산하고 ×60을 빠뜨리거나, 캐노피 후드의 적정 H/E(≤0.7)를 Dalla Valle의 1.5D와 혼동"
      ],
      "week": 10,
      "chapter_title": "산업환기 II — 국소배기·덕트·송풍기",
      "part": "Part III. 작업환경 관리",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    },
    {
      "id": "w10_hood_ce_sp",
      "category": "환기·유체",
      "title": "후드 유입계수(Ce) · 유입손실계수(Fh) · 후드정압(|SPh|)",
      "question": "같은 속도압(VP)을 만들어내는데 직관 입구는 왜 벨마우스보다 정압(|SPh|)이 훨씬 많이 필요할까?",
      "usage": "후드 입구 형상에 따른 압력손실(ΔPh)과 유입계수(Ce)·유입손실계수(Fh)·필요 후드정압(|SPh|)을 상호 환산할 때",
      "mode": [
        "이해",
        "암기"
      ],
      "priority": 1,
      "source_tags": [
        "슬라이드",
        "교재",
        "quiz"
      ],
      "stats": {
        "unique_q": 24,
        "total_appearances": 37,
        "last_year": 2022
      },
      "cross_refs": [
        "w09_pitot_tp_sp_vp",
        "w10_dalla_valle",
        "w10_duct_friction_32x"
      ],
      "formula_parts": [
        {
          "kind": "term",
          "text": "Ce",
          "term": "ce"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "term",
          "text": "√(",
          "term": "ce"
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "term",
              "text": "VP",
              "term": "vp"
            }
          ],
          "den": [
            {
              "kind": "term",
              "text": "|SPh|",
              "term": "sph"
            }
          ]
        },
        {
          "kind": "term",
          "text": ")",
          "term": "ce"
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "Fh",
          "term": "fh"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "const",
              "text": "1",
              "term": "fh",
              "blank": "1"
            }
          ],
          "den": [
            {
              "kind": "term",
              "text": "Ce²",
              "term": "ce"
            }
          ]
        },
        {
          "kind": "sym",
          "text": " − "
        },
        {
          "kind": "const",
          "text": "1",
          "term": "fh",
          "blank": "1"
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "|SPh|",
          "term": "sph"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "term",
          "text": "VP",
          "term": "vp"
        },
        {
          "kind": "sym",
          "text": " + "
        },
        {
          "kind": "term",
          "text": "Fh·VP",
          "term": "dph"
        }
      ],
      "formula_terms": [
        {
          "term": "ce",
          "label": "Ce (유입계수, 0~1)",
          "kind": "이해",
          "note": "이상적 무손실 후드 Ce=1.0, 벨마우스 0.98, 플랜지 0.82, 직관 입구 0.72. Ce가 1에 가까울수록 에너지 손실 최소!"
        },
        {
          "term": "fh",
          "label": "Fh (유입손실계수)",
          "kind": "암기",
          "note": "동압(VP) 대비 와류로 버려지는 손실 비율. Fh = 1/Ce² − 1 = ΔPh/VP = |SPh|/VP − 1"
        },
        {
          "term": "dph",
          "label": "ΔPh = Fh·VP (유입손실)",
          "kind": "이해",
          "note": "공기가 후드 모서리를 돌며 급수축(vena contracta)할 때 발생하는 박리 와류 압력손실"
        },
        {
          "term": "sph",
          "label": "|SPh| = VP(1+Fh) = VP/Ce²",
          "kind": "이해",
          "note": "후드 목 부근 측정 정압의 크기 = 공기를 가속하는 동압(VP) + 와류 유입손실(ΔPh)"
        }
      ],
      "variables": [
        {
          "sym": "Ce",
          "name": "유입계수 (Coefficient of Entry)",
          "unit": "무차원 (≤1)",
          "warn": "손실이 전혀 없는 이상적 후드의 Ce = 1.0 (Fh = 0)"
        },
        {
          "sym": "Fh",
          "name": "유입손실계수",
          "unit": "무차원 (≥0)",
          "warn": "|SPh|/VP = 1 + Fh 이므로 Fh를 구할 때 반드시 '−1'을 잊지 말 것!"
        },
        {
          "sym": "ΔPh",
          "name": "후드 유입손실 (he)",
          "unit": "mmH₂O",
          "warn": "ΔPh = |SPh| − VP = Fh · VP"
        },
        {
          "sym": "|SPh|",
          "name": "후드 정압 크기",
          "unit": "mmH₂O",
          "warn": "흡입측이므로 실제 부호는 음수(−)지만 크기 계산 시 절댓값 |SPh| 사용"
        }
      ],
      "unit_check": "Ce = √(mmH₂O / mmH₂O) = 무차원  |  ΔPh = 무차원 × mmH₂O = mmH₂O",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w10_hood_ce_sp.html",
        "fallback_svg": "../../figures/w10_hood_ce.svg",
        "media_slot": "w10/w10_hood_ce_sp.mp4",
        "media_available": null
      },
      "worked_example": {
        "prompt": "(1) 후드 유입계수 Ce = 0.86, 덕트 속도압 VP = 25 mmH₂O일 때 유입손실 ΔPh(mmH₂O)는? (2) 후드정압 |SPh| = 50 mmH₂O, VP = 20 mmH₂O일 때 유입손실계수 Fh는?",
        "steps": [
          "유입손실계수 환산: Fh = (1 / 0.86²) − 1 = 1.3521 − 1 = 0.3521",
          "후드 압력손실: ΔPh = Fh × VP = 0.3521 × 25 = 8.80 ≈ 8.8 mmH₂O",
          "두 번째 문제: |SPh| = VP(1 + Fh) ⇒ 50 = 20(1 + Fh) ⇒ Fh = 50/20 − 1 = 1.5"
        ],
        "verify_expr": "round((1 / pow(0.86, 2) - 1) * 25, 1) == 8.8 and round(50 / 20 - 1, 1) == 1.5"
      },
      "traps": [
        "가장 잦은 실수: |SPh|/VP = 50/20 = 2.5를 그대로 Fh라고 답하는 함정 → 반드시 1(가속 동압 몫)을 빼서 Fh = 1.5!",
        "유입계수 Ce 계산 시 제곱근(√)을 빼먹고 VP/|SPh|를 그대로 고르는 실수 → Ce = √(VP/|SPh|)",
        "후드정압 측정 위치는 난류 안정화를 위해 후드 연결부에서 덕트 직경의 4~6배(또는 최소 1~3D) 떨어진 직관부"
      ],
      "week": 10,
      "chapter_title": "산업환기 II — 국소배기·덕트·송풍기",
      "part": "Part III. 작업환경 관리",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    },
    {
      "id": "w10_duct_friction_32x",
      "category": "환기·유체",
      "title": "직관 마찰손실(32배 법칙) · 각형 상당직경 · 곡관/합류손실",
      "question": "유량이 같을 때 덕트 직경을 절반(1/2)으로 줄이면 마찰손실이 왜 2배가 아니라 32배로 폭증할까?",
      "usage": "Darcy-Weisbach 직관 마찰손실, 각형 덕트의 원형 상당직경(등유속 vs 등유량), 곡관·합류관 국부 압력손실 산출 시",
      "mode": [
        "이해",
        "암기"
      ],
      "priority": 1,
      "source_tags": [
        "슬라이드",
        "교재",
        "quiz"
      ],
      "stats": {
        "unique_q": 23,
        "total_appearances": 36,
        "last_year": 2020
      },
      "cross_refs": [
        "w09_gas_continuity_reynolds",
        "w10_hood_ce_sp",
        "w10_regain_balance_filter"
      ],
      "formula_parts": [
        {
          "kind": "term",
          "text": "ΔPf",
          "term": "f_fric"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "term",
          "text": "f",
          "term": "f_fric"
        },
        {
          "kind": "sym",
          "text": " · "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "term",
              "text": "L",
              "term": "len_l"
            }
          ],
          "den": [
            {
              "kind": "term",
              "text": "D",
              "term": "diam_d"
            }
          ]
        },
        {
          "kind": "sym",
          "text": " · "
        },
        {
          "kind": "term",
          "text": "VP",
          "term": "vp"
        },
        {
          "kind": "sym",
          "text": " ∝ "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "term",
              "text": "Q²",
              "term": "d5"
            }
          ],
          "den": [
            {
              "kind": "const",
              "text": "D⁵",
              "term": "d5",
              "blank": "D⁵"
            }
          ]
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "de",
          "term": "deq"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "const",
              "text": "2ab",
              "term": "deq",
              "blank": "2ab"
            }
          ],
          "den": [
            {
              "kind": "term",
              "text": "a + b",
              "term": "deq"
            }
          ]
        }
      ],
      "formula_terms": [
        {
          "term": "d5",
          "label": "Q² / D⁵ (직경 절반 → 32배!)",
          "kind": "이해",
          "note": "Q 일정 시 v ∝ 1/D²(4배) → VP ∝ v² ∝ 1/D⁴(16배) → 여기에 L/D의 1/D를 곱해 1/D⁵(2⁵ = 32배)!"
        },
        {
          "term": "f_fric",
          "label": "f · (L/D) · VP (Darcy 식)",
          "kind": "암기",
          "note": "길이 L에 비례, 직경 D에 반비례, 동압 VP(속도²)에 비례. 마찰계수 f는 Moody 선도에서 산출"
        },
        {
          "term": "deq",
          "label": "각형 상당직경 (등유속 vs 등유량)",
          "kind": "암기",
          "note": "등유속(수력직경): 2ab/(a+b) · 등유량(Huebscher): 1.30(ab)^0.625 / (a+b)^0.25"
        },
        {
          "term": "vp",
          "label": "곡관(×θ/90°) · 합류손실",
          "kind": "이해",
          "note": "국부손실 ΔP = ζ·VP. 90°가 아닌 곡관은 ×(θ/90°) 보정. 곡률반경 R/D ≥ 1.5(표준 2.0), 새우곡관 5조각 이상"
        }
      ],
      "variables": [
        {
          "sym": "ΔPf",
          "name": "직관 마찰 압력손실",
          "unit": "mmH₂O",
          "warn": "유속 v 고정이면 1/D 비례지만, 유량 Q 고정이면 1/D⁵ 비례(32배)!"
        },
        {
          "sym": "f",
          "name": "관 마찰계수",
          "unit": "무차원",
          "warn": "레이놀즈수 Re와 덕트 벽면 상대조도(ε/D)로 결정 (Moody chart)"
        },
        {
          "sym": "a, b",
          "name": "각형 덕트 장변 · 단변",
          "unit": "m",
          "warn": "정사각형(a=b)이면 등유속 de = a, 등유량(Huebscher) de ≈ 1.09a"
        },
        {
          "sym": "ζ, θ",
          "name": "국부손실계수 · 곡관각도",
          "unit": "무차원, °",
          "warn": "45° 곡관은 90° 곡관 손실의 절반(45/90 = 0.5배)"
        }
      ],
      "unit_check": "ΔPf = 무차원 × (m/m) × mmH₂O = mmH₂O  |  de = m² / m = m",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w10_duct_friction_32x.html",
        "fallback_svg": "../../figures/w10_duct_friction.svg",
        "media_slot": "w10/w10_duct_friction_32x.mp4",
        "media_available": null
      },
      "worked_example": {
        "prompt": "(1) 일정 유량이 흐르는 원형덕트 직경을 1/2로 줄이면 마찰손실은 몇 배가 되는가? (2) 장변 0.3 m, 단변 0.2 m 각형 덕트의 등유속 상당직경(m)은?",
        "steps": [
          "직경 절반 효과: ΔPf ∝ Q²/D⁵ ⇒ (1 / 0.5)⁵ = 2⁵ = 32배 (v 4배 → VP 16배 → 마찰손실 32배)",
          "등유속 상당직경: de = 2ab / (a + b) = (2 × 0.3 × 0.2) / (0.3 + 0.2) = 0.12 / 0.5 = 0.24 m",
          "참고(등유량 Huebscher): 1.30 × (0.06)^0.625 / (0.5)^0.25 = 0.267 m"
        ],
        "verify_expr": "pow(2, 5) == 32 and round((2 * 0.3 * 0.2) / (0.3 + 0.2), 2) == 0.24"
      },
      "traps": [
        "'유속 일정' vs '유량 일정' 구분! 유량(Q)이 일정할 때 직경 절반은 2배·4배·16배가 아니라 반드시 32배(D⁵)",
        "각형 덕트 상당직경 기출에서 별도 언급 없으면 보통 수력직경(등유속) 2ab/(a+b) 선지가 나오고, '등유량' 명시 시 Huebscher 식 사용",
        "곡관 설계 기준: 곡률반경 R = 1.5D 이상(주로 2.0D), 새우곡관(편접곡관)은 최소 5개 조각 이상"
      ],
      "week": 10,
      "chapter_title": "산업환기 II — 국소배기·덕트·송풍기",
      "part": "Part III. 작업환경 관리",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    },
    {
      "id": "w10_regain_balance_filter",
      "category": "환기·유체",
      "title": "확대관 정압회복 · 합류점 정압평형 · 백필터 · 재순환 외기비",
      "question": "확대관에서 줄어든 동압은 어디로 가며, 합류점 정압이 다르면 어느 쪽 유량을 조절해야 할까?",
      "usage": "확대관 정압회복/손실 계산, 분지관 합류점 정압평형 유량 보정, 백필터 여과속도, 실내 공기 재순환 시 외기 혼합비 산출 시",
      "mode": [
        "이해",
        "암기"
      ],
      "priority": 2,
      "source_tags": [
        "슬라이드",
        "교재",
        "quiz"
      ],
      "stats": {
        "unique_q": 17,
        "total_appearances": 25,
        "last_year": 2022
      },
      "cross_refs": [
        "w09_pitot_tp_sp_vp",
        "w10_duct_friction_32x"
      ],
      "formula_parts": [
        {
          "kind": "term",
          "text": "ΔSP회복",
          "term": "regain"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "term",
          "text": "(VP₁−VP₂)(1−ζ)",
          "term": "regain"
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "Q'",
          "term": "balance"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "term",
          "text": "Q·√(SP높/SP낮)",
          "term": "balance"
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "%외기",
          "term": "recirc"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "term",
              "text": "C재 − C급",
              "term": "recirc"
            }
          ],
          "den": [
            {
              "kind": "term",
              "text": "C재 − C외",
              "term": "recirc"
            }
          ]
        },
        {
          "kind": "const",
          "text": " × 100",
          "term": "recirc",
          "blank": "100"
        }
      ],
      "formula_terms": [
        {
          "term": "regain",
          "label": "확대관 정압회복 (1−ζ)",
          "kind": "이해",
          "note": "줄어든 동압(VP₁−VP₂)이 정압회복(1−ζ)과 압력손실(ζ)로 양분! 회복계수 R = 1−ζ"
        },
        {
          "term": "balance",
          "label": "정압평형 Q' = Q√(SP높/SP낮)",
          "kind": "암기",
          "note": "합류점 정압차 5% 미만 무시 · 5~20%는 저항 적은 관의 유량 증가(Q') · 20% 초과는 덕트 직경 재설계!"
        },
        {
          "term": "filter_v",
          "label": "백필터 여과속도 Q/(πDHn)",
          "kind": "이해",
          "note": "여과포 1개 옆넓이(πDH) × 개수(n)로 총 유량 Q를 나눈 겉보기 여과속도(A/C비)"
        },
        {
          "term": "recirc",
          "label": "재순환 외기비 (지렛대)",
          "kind": "이해",
          "note": "급기 농도 C급이 외기(C외)와 재순환(C재) 사이 내분점! C급이 C재에 가까울수록 외기 비율은 작아짐"
        }
      ],
      "variables": [
        {
          "sym": "ζ, R",
          "name": "확대 손실계수 · 회복계수",
          "unit": "무차원",
          "warn": "회복계수 R = 1 − ζ (합이 1!). 회복량 + 손실량 = VP₁ − VP₂"
        },
        {
          "sym": "SP높, SP낮",
          "name": "합류점 큰·작은 정압 크기",
          "unit": "mmH₂O",
          "warn": "압력손실이 적은 관(SP낮)의 유량을 증가시켜 큰 쪽(SP높)과 맞춤"
        },
        {
          "sym": "D, H, n",
          "name": "여과포 직경 · 유효높이 · 개수",
          "unit": "m, m, 개",
          "warn": "여과속도 cm/s 요구 시 Q(m³/min)를 ÷60으로 m³/s로 바꾸고 ×100!"
        },
        {
          "sym": "C재, C급, C외",
          "name": "재순환·급기·외기 농도",
          "unit": "ppm",
          "warn": "외기비 분자는 (C재 − C급)! (C급 − C외)를 넣으면 재순환 비율이 됨"
        }
      ],
      "unit_check": "Q' = m³/min × √(mmH₂O/mmH₂O) = m³/min  |  Vf = (m³/s) / m² = m/s",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w10_regain_balance_filter.html",
        "fallback_svg": "../../figures/w10_regain_balance.svg",
        "media_slot": "w10/w10_regain_balance_filter.mp4",
        "media_available": null
      },
      "worked_example": {
        "prompt": "(1) 정압회복계수 0.72, 정압회복량 7.2 mmH₂O인 확대관의 압력손실은? (2) 합류점 정압 −34 vs −30 mmH₂O(160 m³/min)일 때 평형 유량 Q'는? (3) C재=800, C급=700, C외=330 ppm일 때 외기비(%)는?",
        "steps": [
          "확대관 손실: ΔVP = 7.2 / 0.72 = 10.0 mmH₂O, 손실계수 ζ = 1 − 0.72 = 0.28 ⇒ 손실 = 10.0 × 0.28 = 2.8 mmH₂O",
          "정압평형 보정: 손실 적은 관(−30) 유량 증가 → Q' = 160 × √(34 / 30) = 160 × 1.0646 = 170.3 ≈ 170 m³/min",
          "재순환 외기비: %외기 = (800 − 700) / (800 − 330) × 100 = 100 / 470 × 100 = 21.3%"
        ],
        "verify_expr": "round((7.2 / 0.72) * (1 - 0.72), 1) == 2.8 and round(160 * sqrt(34 / 30), 0) == 170 and round(((800 - 700) / (800 - 330)) * 100, 1) == 21.3"
      },
      "traps": [
        "정압조절평형법(덕트 크기 설계) vs 댐퍼조절법(현장 유연성↑)의 장단점 반대로 고르는 단골 함정!",
        "합류점 정압차 5~20% 보정 시 '압력손실이 많은 관'이 아니라 '압력손실이 적은 관'의 유량을 증가시킴",
        "재순환 외기비에서 분자에 (C급 − C외)를 넣어 외기비(21.3%) 대신 재순환비(78.7%)를 구하는 실수"
      ],
      "week": 10,
      "chapter_title": "산업환기 II — 국소배기·덕트·송풍기",
      "part": "Part III. 작업환경 관리",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    },
    {
      "id": "w10_fan_laws_power_curve",
      "category": "환기·유체",
      "title": "송풍기 상사법칙 (N¹·N²·N³) · 저항곡선 운전점 · 소요동력",
      "question": "송풍기 회전수(RPM)를 2배로 올려 풍량을 2배 늘리면 전기 동력은 왜 8배로 치솟을까?",
      "usage": "송풍기 회전수·직경 변화에 따른 풍량·풍압·동력 예측, 시스템 저항곡선(ΔP=KQ²) 교차 운전점 해석, 송풍기 소요동력(kW) 산출 시",
      "mode": [
        "이해",
        "암기"
      ],
      "priority": 1,
      "source_tags": [
        "슬라이드",
        "교재",
        "quiz"
      ],
      "stats": {
        "unique_q": 27,
        "total_appearances": 44,
        "last_year": 2021
      },
      "cross_refs": [
        "w09_pitot_tp_sp_vp",
        "w10_duct_friction_32x"
      ],
      "formula_parts": [
        {
          "kind": "term",
          "text": "Q∝N",
          "term": "law_q"
        },
        {
          "kind": "sep",
          "text": " , "
        },
        {
          "kind": "term",
          "text": "P∝N²",
          "term": "law_p"
        },
        {
          "kind": "sep",
          "text": " , "
        },
        {
          "kind": "term",
          "text": "L∝N³",
          "term": "law_l"
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "L(kW)",
          "term": "power"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "term",
              "text": "Q · P",
              "term": "power"
            }
          ],
          "den": [
            {
              "kind": "const",
              "text": "6,120",
              "term": "power",
              "blank": "6,120"
            },
            {
              "kind": "sym",
              "text": " · "
            },
            {
              "kind": "term",
              "text": "η",
              "term": "eta"
            }
          ]
        }
      ],
      "formula_terms": [
        {
          "term": "law_q",
          "label": "풍량 Q ∝ N¹ (직경 D³)",
          "kind": "이해",
          "note": "날개 회전수에 정비례해 공기 이송량 증가. 직경 변화 시에는 Q ∝ D³"
        },
        {
          "term": "law_p",
          "label": "풍압 P ∝ N² (직경 D²)",
          "kind": "이해",
          "note": "시스템 저항 ΔP = K·Q²이므로 Q가 N배 되면 극복해야 할 풍압은 N²배! (직경은 D²에 비례)"
        },
        {
          "term": "law_l",
          "label": "동력 L ∝ N³ (직경 D⁵)",
          "kind": "암기",
          "note": "동력 = 풍량(N¹) × 풍압(N²) = N³! 회전수 2배 → 동력 2³ = 8배 폭증 (직경은 D⁵)"
        },
        {
          "term": "power",
          "label": "소요동력 6,120η / SI 1,000η",
          "kind": "암기",
          "note": "Q[m³/min]·P[mmH₂O]/(6,120η) = Q[m³/s]·P[mmH₂O]/(102η) = Q[m³/s]·P[Pa]/(1,000η) [kW]"
        }
      ],
      "variables": [
        {
          "sym": "N",
          "name": "송풍기 회전수",
          "unit": "rpm",
          "warn": "회전수 상사법칙: Q ∝ N¹, P ∝ N², L ∝ N³ (1·2·3승!)"
        },
        {
          "sym": "Q, P",
          "name": "풍량 · 송풍기 유효전압(FTP)",
          "unit": "m³/min, mmH₂O",
          "warn": "Q가 m³/s이면 분모는 6,120이 아니라 102 (= 6,120 ÷ 60)!"
        },
        {
          "sym": "η",
          "name": "송풍기 효율 (전압효율)",
          "unit": "무차원 (0~1)",
          "warn": "75%는 반드시 0.75로 대입! 송풍기 동력에 여유율 α를 주면 분자에 ×α"
        },
        {
          "sym": "K",
          "name": "덕트 시스템 저항계수",
          "unit": "mmH₂O/(m³/min)²",
          "warn": "덕트 시스템 저항곡선 ΔP = K·Q²와 송풍기 성능곡선의 교점이 실제 운전점"
        }
      ],
      "unit_check": "SI: (m³/s × N/m²) / 1,000 = (N·m/s)/1,000 = kW  |  공학: (m³/min × kgf/m²) / 6,120 = kW",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w10_fan_laws_power_curve.html",
        "fallback_svg": "../../figures/w10_fan_laws.svg",
        "media_slot": "w10/w10_fan_laws_power_curve.mp4",
        "media_available": null
      },
      "worked_example": {
        "prompt": "(1) 풍량 2 m³/s (= 120 m³/min), 송풍기 유효전압 100 mmH₂O, 효율 75%일 때 소요동력(kW)은? (2) 이 송풍기 회전수를 2배로 높이면 동력은 몇 배가 되는가?",
        "steps": [
          "단위 맞춤: Q = 2 m³/s = 120 m³/min, P = 100 mmH₂O, η = 0.75",
          "소요동력: L = (120 × 100) / (6,120 × 0.75) = 12,000 / 4,590 = 2.61 ≈ 2.6 kW (또는 2×100/(102×0.75) = 2.61 kW)",
          "상사법칙: 회전수 N이 2배 → Q 2배, P 4배, 소요동력 L은 2³ = 8배(약 20.9 kW)"
        ],
        "verify_expr": "round((120 * 100) / (6120 * 0.75), 1) == 2.6 and pow(2, 3) == 8"
      },
      "traps": [
        "Q 단위 함정 1위: 문제에서 Q를 m³/s로 주었는데 분모에 6,120을 그대로 쓰는 실수 → m³/s는 102η, m³/min은 6,120η, SI(m³/s·Pa)는 1,000η!",
        "상사법칙 직경(D) 함정: 풍압 P는 날개 직경에 '정비례'가 아니라 D²에 비례 (Q∝D³, P∝D², L∝D⁵)",
        "소요동력(kW) 공식의 3요소는 풍량·유효전압·효율뿐 ('송풍기 종류'는 공식 인자가 아님)"
      ],
      "week": 10,
      "chapter_title": "산업환기 II — 국소배기·덕트·송풍기",
      "part": "Part III. 작업환경 관리",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    },
    {
      "id": "w11_bei_half_life_wipe",
      "category": "독성",
      "title": "생물학적 반감기 · 크레아티닌 보정 · Kow · 표면 와이프 기준",
      "question": "왜 일산화탄소(COHb)는 작업 종료 15분 내 채혈해야 하고, 혈중 납은 아무 때나 채혈해도 될까?",
      "usage": "생물학적 노출지수(BEI) 시료채취 시기 결정, 소변 농도의 크레아티닌 보정, 피부흡수성(Kow) 판단 및 표면 와이프 관리기준 산출 시",
      "mode": [
        "이해",
        "암기"
      ],
      "priority": 1,
      "source_tags": [
        "슬라이드",
        "교재",
        "quiz"
      ],
      "stats": {
        "unique_q": 11,
        "total_appearances": 18,
        "last_year": 2022
      },
      "cross_refs": [
        "w04_clearance_interactions",
        "w07_radiation_dose_decay"
      ],
      "formula_parts": [
        {
          "kind": "term",
          "text": "잔류비율",
          "term": "halflife"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "const",
              "text": "1",
              "term": "halflife"
            }
          ],
          "den": [
            {
              "kind": "const",
              "text": "2",
              "term": "halflife",
              "blank": "2"
            }
          ]
        },
        {
          "kind": "sup",
          "text": "t / T½",
          "term": "halflife",
          "blank": "t/T½"
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "C보정",
          "term": "creatinine"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "term",
              "text": "C측정",
              "term": "creatinine"
            }
          ],
          "den": [
            {
              "kind": "term",
              "text": "Cr(0.3~3.4 g/L)",
              "term": "creatinine",
              "blank": "0.3~3.4"
            }
          ]
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "표면기준",
          "term": "wipe"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "term",
              "text": "TWA",
              "term": "wipe"
            },
            {
              "kind": "sym",
              "text": " × "
            },
            {
              "kind": "const",
              "text": "10 m³",
              "term": "wipe",
              "blank": "10"
            }
          ],
          "den": [
            {
              "kind": "const",
              "text": "100 cm²",
              "term": "wipe",
              "blank": "100"
            }
          ]
        }
      ],
      "formula_terms": [
        {
          "term": "halflife",
          "label": "반감기 감쇠 (1/2)^(t/T½)",
          "kind": "이해",
          "note": "T½이 짧으면(COHb ~4h) 퇴근 직후 15분 내 채혈 필수; T½이 길면(납 ~30일) 수시 채혈 가능"
        },
        {
          "term": "creatinine",
          "label": "크레아티닌 보정 (0.3~3.4 g/L)",
          "kind": "암기",
          "note": "수분 섭취로 희석·농축된 소변 오차를 보정. 0.3 미만(과희석)·3.4 초과(과농축)는 폐기 재채취"
        },
        {
          "term": "kow",
          "label": "log Kow (−0.5 ~ +3.0)",
          "kind": "암기",
          "note": "옥탄올-물 분배계수(지용성 지표). −0.5~+3.0 구간에서 각질층·표피를 모두 통과해 피부흡수 최대"
        },
        {
          "term": "wipe",
          "label": "표면 와이프 (TWA×10 m³ / 100 cm²)",
          "kind": "이해",
          "note": "하루 호흡량 10 m³ 속 허용량을 표준 거즈 면적 10×10 cm (= 100 cm²)에 대응시킨 관리기준"
        }
      ],
      "variables": [
        {
          "sym": "T½",
          "name": "생물학적 반감기",
          "unit": "hr 또는 일",
          "warn": "COHb 약 4시간(종료 15분 내 채혈, 냉동금지), 혈중 납 약 30일(채취시기 무관)"
        },
        {
          "sym": "Cr",
          "name": "소변 크레아티닌 농도",
          "unit": "g/L",
          "warn": "유효 범위 0.3~3.4 g/L (비중 기준 1.010~1.030). 소변 시료에 EDTA 항응고제는 넣지 않음!"
        },
        {
          "sym": "Kow",
          "name": "옥탄올-물 분배계수",
          "unit": "무차원",
          "warn": "피부(Skin) 표시는 Kow가 '높아(지용성)' 피부흡수가 잘 되는 물질에 부여 (낮은 물질 ✗)"
        },
        {
          "sym": "A_wipe",
          "name": "표면 와이프 표준 면적",
          "unit": "cm²",
          "warn": "10 cm × 10 cm = 100 cm². 일일 호흡량 10 m³/일(8시간 작업)과 짝으로 암기"
        }
      ],
      "unit_check": "(mg/m³ × m³) / 100 cm² = mg / 100 cm²  (소변 보정: μg/L ÷ g/L = μg/g Cr)",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w11_bei_half_life_wipe.html",
        "fallback_svg": "../../figures/w11_bei_half_life.svg",
        "media_slot": "w11/w11_bei_half_life.mp4",
        "media_available": null
      },
      "worked_example": {
        "prompt": "(1) COHb 반감기가 4시간일 때 작업 종료 후 8시간 경과 시 잔류비율, (2) 소변 대사산물 400 μg/L·크레아티닌 0.8 g/L일 때 보정농도, (3) 8시간 TWA가 0.05 mg/m³인 물질의 표면 와이프 관리기준(μg/100 cm²)은?",
        "steps": [
          "반감기 잔류비율: (1/2)^(8/4) = (1/2)² = 0.25 (25%만 남아 지연 채혈 시 75% 손실! 반면 혈중 납 T½=30일은 8시간 후에도 99.2% 잔류)",
          "크레아티닌 보정: 0.8 g/L는 유효범위(0.3~3.4 g/L) 이내 → C보정 = 400 μg/L ÷ 0.8 g/L = 500 μg/g Cr",
          "표면 와이프 관리기준: (0.05 mg/m³ × 10 m³) / 100 cm² = 0.5 mg / 100 cm² = 500 μg / 100 cm²"
        ],
        "verify_expr": "round(pow(0.5, 8 / 4), 2) == 0.25 and round(400 / 0.8, 1) == 500.0 and round(0.05 * 10 * 1000, 1) == 500.0"
      },
      "traps": [
        "혈액 내 휘발성 물질 BEI는 동맥혈이 아니라 '정맥혈(venous blood)' 농도를 기준으로 측정한다",
        "소변 시료는 크레아티닌(0.3~3.4 g/L)이나 비중으로 보정하지만, 혈액용 항응고제(EDTA)는 넣지 않는다",
        "COHb 채혈 시료는 용혈·변질 방지를 위해 냉동 보관 금지(냉장 2~8℃), 작업 종료 후 15분 이내 채혈 필수",
        "ACGIH Skin 표시 기준: 옥탄올-물 분배계수(Kow)가 높아 피부 투과가 용이한 물질(log Kow −0.5~+3.0 최대)"
      ],
      "week": 11,
      "chapter_title": "생물학적 유해인자·BEI",
      "part": "Part III. 작업환경 관리",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    },
    {
      "id": "w12_niosh_rwl_li",
      "category": "인간공학·생리",
      "title": "NIOSH 들기공식 (RWL 6승수 · 들기지수 LI) · 1981 AL/MPL",
      "question": "상자를 몸에서 25 cm에서 50 cm로 멀리 뻗어 들면 권장무게한계(RWL)가 왜 절반으로 뚝 떨어질까?",
      "usage": "중량물 수동 들기작업의 권장무게한계(RWL)와 요통 위험도(들기지수 LI)를 평가하고 최우선 공학적 개선 요소를 도출할 때",
      "mode": [
        "이해",
        "암기"
      ],
      "priority": 1,
      "source_tags": [
        "슬라이드",
        "교재",
        "quiz"
      ],
      "stats": {
        "unique_q": 16,
        "total_appearances": 31,
        "last_year": 2022
      },
      "cross_refs": [
        "w13_local_ms_heartrate",
        "w13_rmr_hertig_rest"
      ],
      "formula_parts": [
        {
          "kind": "term",
          "text": "RWL",
          "term": "rwl"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "const",
          "text": "23",
          "term": "lc",
          "blank": "23"
        },
        {
          "kind": "sym",
          "text": " × "
        },
        {
          "kind": "term",
          "text": "HM",
          "term": "hm"
        },
        {
          "kind": "sym",
          "text": " × "
        },
        {
          "kind": "term",
          "text": "VM",
          "term": "vm"
        },
        {
          "kind": "sym",
          "text": " × "
        },
        {
          "kind": "term",
          "text": "DM",
          "term": "dm"
        },
        {
          "kind": "sym",
          "text": " × "
        },
        {
          "kind": "term",
          "text": "AM",
          "term": "am"
        },
        {
          "kind": "sym",
          "text": " × "
        },
        {
          "kind": "term",
          "text": "FM",
          "term": "fm"
        },
        {
          "kind": "sym",
          "text": " × "
        },
        {
          "kind": "term",
          "text": "CM",
          "term": "cm"
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "LI",
          "term": "li"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "term",
              "text": "실제무게(L)",
              "term": "li"
            }
          ],
          "den": [
            {
              "kind": "term",
              "text": "RWL",
              "term": "rwl"
            }
          ]
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "MPL",
          "term": "mpl"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "const",
          "text": "3",
          "term": "mpl",
          "blank": "3"
        },
        {
          "kind": "term",
          "text": "·AL",
          "term": "mpl"
        }
      ],
      "formula_terms": [
        {
          "term": "lc",
          "label": "LC = 23 kg (하중상수)",
          "kind": "암기",
          "note": "가장 이상적인 자세(H=25 cm, V=75 cm, D≤25 cm, A=0°, 손잡이 좋음)에서 들 수 있는 최대 기준 무게"
        },
        {
          "term": "hm",
          "label": "HM = 25 / H (수평승수)",
          "kind": "이해",
          "note": "발목 중심에서 손까지 수평거리 H(25~63 cm). H가 25→50 cm로 2배 멀어지면 지렛대 토크가 2배 → HM=0.5"
        },
        {
          "term": "vm",
          "label": "VM = 1 − 0.003|V−75| (수직승수)",
          "kind": "암기",
          "note": "손 높이 V(0~175 cm)가 최적 높이 75 cm(주먹 높이)에서 위·아래로 벗어날수록 감점"
        },
        {
          "term": "dm",
          "label": "DM = 0.82 + 4.5 / D (이동승수)",
          "kind": "암기",
          "note": "수직 이동거리 D(25~175 cm). D≤25 cm이면 1.0, 이동거리가 클수록 감소"
        },
        {
          "term": "am",
          "label": "AM = 1 − 0.0032A (비대칭승수)",
          "kind": "암기",
          "note": "몸통 비틀림 각도 A(0~135°). 90° 비틀면 AM ≈ 0.71로 허리 디스크 비틀림 부하 급증"
        },
        {
          "term": "cm",
          "label": "CM 결합승수 (1.0 / 0.95 / 0.90)",
          "kind": "암기",
          "note": "손잡이(파지) 상태: 좋음 1.00, 보통 0.95, 나쁨 0.90 (V<75 cm 기준)"
        },
        {
          "term": "li",
          "label": "LI = 실제무게 / RWL (1 / 3 판정)",
          "kind": "이해",
          "note": "LI < 1 안전, 1 ≤ LI < 3 관리적 개선 필요, LI ≥ 3 위험(즉시 공학적 재설계). 가장 작은 승수가 개선 1순위!"
        },
        {
          "term": "mpl",
          "label": "1981 NIOSH: MPL = 3 × AL",
          "kind": "암기",
          "note": "구버전 최대허용한계(MPL) = 3 × 감시기준(AL). MPL 초과는 반드시 공학적 재설계 적용"
        }
      ],
      "variables": [
        {
          "sym": "H",
          "name": "수평거리",
          "unit": "cm",
          "warn": "유효 범위 25~63 cm (25 미만은 HM=1.0, 63 초과는 HM=0). 6승수 중 감소폭이 가장 큼"
        },
        {
          "sym": "V",
          "name": "수직높이",
          "unit": "cm",
          "warn": "최적 높이 75 cm (주먹 높이). 바닥(V=0)에서는 VM = 0.775"
        },
        {
          "sym": "D",
          "name": "수직 이동거리",
          "unit": "cm",
          "warn": "D = |V끝 − V시작|. 25 cm 이하이면 DM = 1.0"
        },
        {
          "sym": "A",
          "name": "비대칭 각도",
          "unit": "°(도)",
          "warn": "0~135°. 135° 초과는 AM = 0"
        },
        {
          "sym": "FM",
          "name": "빈도승수",
          "unit": "무차원",
          "warn": "분당 들기 횟수·작업 지속시간·V 높이 표로 결정(0~1.0)"
        },
        {
          "sym": "LI",
          "name": "들기지수 (Lifting Index)",
          "unit": "무차원",
          "warn": "RWL이 이미 주어지면 이동거리·빈도는 다시 곱하지 않고 바로 L/RWL 계산!"
        }
      ],
      "unit_check": "kg × (무차원 6승수) = kg (RWL),  LI = kg / kg = 무차원",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w12_niosh_rwl_li.html",
        "fallback_svg": "../../figures/w12_niosh_rwl.svg",
        "media_slot": "w12/w12_niosh_rwl.mp4",
        "media_available": null
      },
      "worked_example": {
        "prompt": "15 kg 상자를 수평거리 H = 50 cm, 수직높이 V = 50 cm, 이동거리 D = 45 cm, 비대칭각 A = 45°, 빈도승수 FM = 0.88, 결합승수 CM = 0.95(보통) 조건으로 들 때 RWL(kg), 들기지수(LI), 최우선 개선 항목은?",
        "steps": [
          "4개 기하 승수 계산: HM = 25/50 = 0.500, VM = 1 − 0.003|50−75| = 0.925, DM = 0.82 + 4.5/45 = 0.920, AM = 1 − 0.0032×45 = 0.856",
          "권장무게한계 RWL = 23 × 0.500 × 0.925 × 0.920 × 0.856 × 0.88 × 0.95 = 7.00 kg",
          "들기지수 LI = 15 / 7.00 = 2.14 (1 ≤ LI < 3 주의 구간) → 6승수 중 가장 작은 HM(0.500) 개선(상자를 몸에 밀착)이 1순위!"
        ],
        "verify_expr": "round(23 * (25 / 50) * (1 - 0.003 * abs(50 - 75)) * (0.82 + 4.5 / 45) * (1 - 0.0032 * 45) * 0.88 * 0.95, 2) == 7.0 and round(15 / (23 * (25 / 50) * (1 - 0.003 * abs(50 - 75)) * (0.82 + 4.5 / 45) * (1 - 0.0032 * 45) * 0.88 * 0.95), 2) == 2.14"
      },
      "traps": [
        "문제에 RWL이 이미 주어져 있는데 이동거리(D)나 분당 빈도를 함정 조건으로 함께 제시하는 기출이 많다 — LI는 무조건 '실제무게 ÷ RWL'!",
        "NIOSH 1981 AL(감시기준) 식의 요소는 수평거리(H)·수직거리(V)·이동거리(D)·빈도(F) 4개이며 '이동속도'는 포함되지 않는다",
        "LI 판정(1, 3)과 구버전 MPL = 3 × AL이 정확히 3배 관계로 연결됨(MPL 초과 시 반드시 공학적 재설계)",
        "6개 승수는 모두 1 이하의 감점 계수이므로, 개선 우선순위는 숫자가 가장 작은 승수부터 높이는 것!"
      ],
      "week": 12,
      "chapter_title": "인간공학과 근골격계질환",
      "part": "Part III. 작업환경 관리",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    },
    {
      "id": "w13_respirator_pf_muc",
      "category": "인간공학·생리",
      "title": "호흡보호구 보호계수(PF·APF) · 최대사용농도(MUC) · 정화통 수명",
      "question": "마스크 가장자리에 1~2 mm 틈만 벌어져도 왜 보호계수(PF)가 순식간에 무너질까?",
      "usage": "호흡보호구의 실측 보호성능(PF) 평가, 최대사용농도(MUC) 및 요구 최소 APF 산정, 방독마스크 정화통 유효시간 계산 시",
      "mode": [
        "이해",
        "암기"
      ],
      "priority": 1,
      "source_tags": [
        "슬라이드",
        "교재",
        "quiz"
      ],
      "stats": {
        "unique_q": 15,
        "total_appearances": 28,
        "last_year": 2021
      },
      "cross_refs": [
        "w02_sorbent_breakthrough",
        "w06_nrr_hearing_vib"
      ],
      "formula_parts": [
        {
          "kind": "term",
          "text": "PF",
          "term": "pf"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "term",
              "text": "C₀(밖)",
              "term": "pf",
              "blank": "C₀"
            }
          ],
          "den": [
            {
              "kind": "term",
              "text": "C₁(안)",
              "term": "pf",
              "blank": "C₁"
            }
          ]
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "MUC",
          "term": "muc"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "term",
          "text": "TLV",
          "term": "muc"
        },
        {
          "kind": "sym",
          "text": " × "
        },
        {
          "kind": "term",
          "text": "APF",
          "term": "apf",
          "blank": "APF"
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "t",
          "term": "cartridge"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "term",
              "text": "tₛ × Cₛ",
              "term": "cartridge",
              "blank": "tₛ×Cₛ"
            }
          ],
          "den": [
            {
              "kind": "term",
              "text": "C_w",
              "term": "cartridge",
              "blank": "C_w"
            }
          ]
        }
      ],
      "formula_terms": [
        {
          "term": "pf",
          "label": "PF = C₀ / C₁ (밖 ÷ 안)",
          "kind": "이해",
          "note": "보호구 외부 농도(C₀)를 내부 농도(C₁)로 나눈 비. 밀착 틈새가 생기면 C₁이 급증해 PF가 급락"
        },
        {
          "term": "muc",
          "label": "MUC = TLV × APF (최대사용농도)",
          "kind": "이해",
          "note": "해당 보호구로 안전하게 들어갈 수 있는 최대 공기 중 농도 (단, IDLH와 정화통 한계 초과 불가)"
        },
        {
          "term": "apf",
          "label": "요구 최소 APF = C예상 / TLV",
          "kind": "이해",
          "note": "작업장 예상농도를 노출기준 이하로 낮추기 위해 필요한 최소 할당보호계수(APF)"
        },
        {
          "term": "cartridge",
          "label": "정화통 수명 t = (tₛ·Cₛ) / C_w",
          "kind": "이해",
          "note": "정화통의 총 흡착용량(C·t)이 일정하다는 원리 → 작업장 농도가 2배면 사용시간은 절반!"
        }
      ],
      "variables": [
        {
          "sym": "C₀, C₁",
          "name": "보호구 밖·안 농도",
          "unit": "ppm 또는 mg/m³",
          "warn": "유량 비(Q₀/Q₁)가 아니라 '농도 비(C₀/C₁)'! 분모·분자 뒤집기 주의"
        },
        {
          "sym": "APF",
          "name": "할당보호계수",
          "unit": "무차원",
          "warn": "훈련된 착용자가 적절히 밀착 착용 시 기대되는 최소 보호정도치(반면형 10, 전면형 50 등)"
        },
        {
          "sym": "MUC",
          "name": "최대사용농도",
          "unit": "ppm 또는 mg/m³",
          "warn": "계산된 MUC가 IDLH(즉시 생명·건강 위험농도)를 넘으면 IDLH가 절대 상한"
        },
        {
          "sym": "tₛ, Cₛ",
          "name": "표준 파과시간·시험농도",
          "unit": "분, % 또는 ppm",
          "warn": "Cₛ와 작업장 농도 C_w의 단위를 반드시 통일(둘 다 % 또는 둘 다 ppm)"
        }
      ],
      "unit_check": "PF = (ppm/ppm) 무차원,  MUC = mg/m³ × 무차원 = mg/m³,  t = (분×%)/% = 분",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w13_respirator_pf_muc.html",
        "fallback_svg": "../../figures/w13_respirator_pf.svg",
        "media_slot": "w13/w13_respirator_pf.mp4",
        "media_available": null
      },
      "worked_example": {
        "prompt": "(1) 보호구 밖 농도 300 ppm, 안 농도 12 ppm일 때 보호계수(PF), (2) APF = 25 보호구로 구리흄(TLV 0.3 mg/m³) 작업 시 MUC, (3) 사염화탄소 0.4%에서 100분 유효한 정화통을 0.1% 환경에서 쓸 때 유효시간은?",
        "steps": [
          "보호계수: PF = C₀ / C₁ = 300 / 12 = 25 (외부 농도를 1/25로 저감)",
          "최대사용농도: MUC = TLV × APF = 0.3 mg/m³ × 25 = 7.5 mg/m³",
          "정화통 유효시간: t = (tₛ × Cₛ) / C_w = (100 × 0.4) / 0.1 = 400분 (농도가 1/4 → 수명 4배)"
        ],
        "verify_expr": "round(300 / 12, 1) == 25.0 and round(0.3 * 25, 1) == 7.5 and round((100 * 0.4) / 0.1, 1) == 400.0"
      },
      "traps": [
        "APF/PF는 '유량의 비(Q₀/Q₁)'가 아니라 '농도의 비(C₀/C₁)'이다 (기출 단골 오답 선지!)",
        "방독마스크(공기정화식)는 산소농도 18% 미만 밀폐공간·IDLH 환경에서는 절대 사용 금지 → 송기마스크·공기호흡기 필수",
        "필터 효율이 99.97%여도 안면부 밀착 틈새로 공기가 5%만 새면 실효 PF는 20 이하로 폭락한다"
      ],
      "week": 13,
      "chapter_title": "개인보호구와 작업생리",
      "part": "Part III. 작업환경 관리",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    },
    {
      "id": "w13_rmr_hertig_rest",
      "category": "인간공학·생리",
      "title": "작업대사율(RMR) · 실동률 · Hertig 휴식배분(PWC/3) · 산소환산",
      "question": "PWC가 15 kcal/min인 근로자가 6.5 kcal/min 강도로 일할 때, 매시간 몇 분 쉬어야 8시간을 버틸까?",
      "usage": "전신 작업강도(RMR)에 따른 실동률·계속작업 한계시간 계산 및 Hertig 식으로 매시간 적정 휴식·작업 시간을 배분할 때",
      "mode": [
        "이해",
        "암기"
      ],
      "priority": 1,
      "source_tags": [
        "슬라이드",
        "교재",
        "quiz"
      ],
      "stats": {
        "unique_q": 21,
        "total_appearances": 44,
        "last_year": 2022
      },
      "cross_refs": [
        "w13_local_ms_heartrate",
        "w12_niosh_rwl_li"
      ],
      "formula_parts": [
        {
          "kind": "term",
          "text": "RMR",
          "term": "rmr"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "term",
              "text": "E작업 − E안정",
              "term": "rmr"
            }
          ],
          "den": [
            {
              "kind": "term",
              "text": "E기초",
              "term": "rmr",
              "blank": "기초대사"
            }
          ]
        },
        {
          "kind": "sep",
          "text": "  ,  "
        },
        {
          "kind": "term",
          "text": "실동률(%)",
          "term": "duty"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "const",
          "text": "85 − 5",
          "term": "duty",
          "blank": "85−5"
        },
        {
          "kind": "term",
          "text": "·RMR",
          "term": "duty"
        },
        {
          "kind": "sep",
          "text": "  ,  "
        },
        {
          "kind": "term",
          "text": "T_rest",
          "term": "hertig"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "const",
              "text": "PWC/3",
              "term": "pwc3",
              "blank": "PWC/3"
            },
            {
              "kind": "sym",
              "text": " − "
            },
            {
              "kind": "term",
              "text": "E작업",
              "term": "hertig"
            }
          ],
          "den": [
            {
              "kind": "term",
              "text": "E휴식",
              "term": "hertig"
            },
            {
              "kind": "sym",
              "text": " − "
            },
            {
              "kind": "term",
              "text": "E작업",
              "term": "hertig"
            }
          ]
        }
      ],
      "formula_terms": [
        {
          "term": "rmr",
          "label": "RMR = (작업 − 안정) / 기초",
          "kind": "암기",
          "note": "순수 작업에 쓰인 추가 열량을 기초대사량으로 나눈 배수. 작업시간은 직접 들어가지 않음!"
        },
        {
          "term": "duty",
          "label": "실동률(%) = 85 − 5·RMR · log T = 3.724 − 3.25 log RMR",
          "kind": "암기",
          "note": "사이또·오시마 식: RMR이 1 오를 때마다 실동률 5% 감소, 계속작업 한계시간(분)은 로그 급감"
        },
        {
          "term": "pwc3",
          "label": "8시간 상한 E = PWC / 3 · 산소 1 L ≈ 5 kcal",
          "kind": "암기",
          "note": "1일 8시간 지속 가능한 평균 에너지 소비 상한은 최대 육체적 작업능력(PWC)의 1/3 (약 5 kcal/min)"
        },
        {
          "term": "hertig",
          "label": "Hertig 휴식비율 · log T_end = 3.720 − 0.1949E",
          "kind": "이해",
          "note": "작업(E작업)과 휴식(E휴식)의 시간 가중평균을 정확히 PWC/3 지렛대 균형점에 맞추는 내분점 비율!"
        }
      ],
      "variables": [
        {
          "sym": "RMR",
          "name": "작업대사율",
          "unit": "무차원",
          "warn": "0~1 경작업, 1~2 중등, 2~4 강작업, 4~7 중작업, 7~ 격심작업"
        },
        {
          "sym": "PWC",
          "name": "최대 육체적 작업능력",
          "unit": "kcal/min",
          "warn": "성인 남성 평균 약 15 kcal/min → 8시간 상한 PWC/3 = 5 kcal/min (= 산소 1 L/min)"
        },
        {
          "sym": "T_rest",
          "name": "휴식시간 비율",
          "unit": "비율 (0~1)",
          "warn": "매시간 휴식(분) = T_rest × 60, 작업(분) = 60 − 휴식(분). E작업 ≤ PWC/3이면 추가 휴식 불필요"
        },
        {
          "sym": "T, T_end",
          "name": "계속작업 한계시간",
          "unit": "분(min)",
          "warn": "log₁₀ 기준! RMR식(3.724−3.25 log RMR)과 에너지식(3.720−0.1949E)의 상수 구분"
        }
      ],
      "unit_check": "RMR = kcal/kcal 무차원,  T_rest = (kcal/min)/(kcal/min) 무차원 × 60 = 분/시간",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w13_rmr_hertig_rest.html",
        "fallback_svg": "../../figures/w13_rmr_hertig.svg",
        "media_slot": "w13/w13_rmr_hertig.mp4",
        "media_available": null
      },
      "worked_example": {
        "prompt": "(1) PWC = 15 kcal/min, 작업대사량 6.5 kcal/min, 휴식대사량 1.5 kcal/min일 때 Hertig 매시간 휴식/작업 분 배분은? (2) RMR = 3일 때 실동률(%)과 계속작업 한계시간(분)은?",
        "steps": [
          "8시간 에너지 상한: E_8h = PWC / 3 = 15 / 3 = 5.0 kcal/min",
          "Hertig 휴식비율: T_rest = (5.0 − 6.5) / (1.5 − 6.5) = (−1.5) / (−5.0) = 0.30 → 매시간 0.30 × 60 = 18분 휴식, 42분 작업",
          "RMR = 3 실동률 및 한계시간: 실동률 = 85 − 5×3 = 70%, log₁₀ T = 3.724 − 3.25×log₁₀(3) = 2.173 → T = 10^2.173 ≈ 149분"
        ],
        "verify_expr": "round((15 / 3 - 6.5) / (1.5 - 6.5) * 60, 1) == 18.0 and (85 - 5 * 3) == 70 and round(pow(10, 3.724 - 3.25 * log10(3)), 0) == 149"
      },
      "traps": [
        "Hertig 식 (PWC/3 − E작업) / (E휴식 − E작업)은 분자·분모 모두 음수라 부호가 상쇄되어 양수가 된다 — (E작업 − PWC/3)/(E작업 − E휴식)과 완전히 동일!",
        "RMR 계산에 직접 필요한 항목은 작업시 열량·안정시 열량·기초대사량 3가지이며 '작업시간'은 분자·분모에서 소거되어 직접 필요하지 않다",
        "산소 1 L 소비 ≈ 5 kcal 생성 → 산소 소비량이 주어지면 ×5 해서 kcal/min으로 환산 후 Hertig 식에 대입!"
      ],
      "week": 13,
      "chapter_title": "개인보호구와 작업생리",
      "part": "Part III. 작업환경 관리",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    },
    {
      "id": "w13_local_ms_heartrate",
      "category": "인간공학·생리",
      "title": "국소작업강도(%MS) · 적정작업시간 · 회복 심박수 피로판정(Brouha)",
      "question": "작업이 끝난 뒤 3분 동안 심박수가 왜 빨리 안 떨어지면 심한 전신피로일까?",
      "usage": "양손/한손 국소 근력 작업강도(%MS)와 지속가능 적정작업시간을 계산하고, 작업 종료 후 회복 심박수로 심한 전신피로를 판정할 때",
      "mode": [
        "이해",
        "암기"
      ],
      "priority": 1,
      "source_tags": [
        "슬라이드",
        "교재",
        "quiz"
      ],
      "stats": {
        "unique_q": 12,
        "total_appearances": 23,
        "last_year": 2022
      },
      "cross_refs": [
        "w13_rmr_hertig_rest",
        "w12_niosh_rwl_li"
      ],
      "formula_parts": [
        {
          "kind": "term",
          "text": "%MS",
          "term": "ms"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "frac",
          "num": [
            {
              "kind": "term",
              "text": "RF",
              "term": "rf",
              "blank": "RF"
            }
          ],
          "den": [
            {
              "kind": "term",
              "text": "MS(약한손)",
              "term": "ms",
              "blank": "MS"
            }
          ]
        },
        {
          "kind": "const",
          "text": " × 100",
          "term": "ms"
        },
        {
          "kind": "sep",
          "text": "  ,  "
        },
        {
          "kind": "term",
          "text": "t(초)",
          "term": "time"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "const",
          "text": "671,120",
          "term": "time",
          "blank": "671,120"
        },
        {
          "kind": "sym",
          "text": " · "
        },
        {
          "kind": "term",
          "text": "%MS",
          "term": "ms"
        },
        {
          "kind": "sup",
          "text": "−2.222",
          "term": "time",
          "blank": "−2.222"
        },
        {
          "kind": "sep",
          "text": "  ,  "
        },
        {
          "kind": "term",
          "text": "HR₃₀₋₆₀ > ",
          "term": "hr1"
        },
        {
          "kind": "const",
          "text": "110",
          "term": "hr1",
          "blank": "110"
        },
        {
          "kind": "sym",
          "text": " & "
        },
        {
          "kind": "term",
          "text": "HR₆₀₋₉₀ − HR₁₅₀₋₁₈₀ < ",
          "term": "hrdiff"
        },
        {
          "kind": "const",
          "text": "10",
          "term": "hrdiff",
          "blank": "10"
        }
      ],
      "formula_terms": [
        {
          "term": "rf",
          "label": "RF = 소요근력 (양손 들기 W / 2)",
          "kind": "암기",
          "note": "상자를 '두 손'으로 들 때 한 손이 부담하는 힘은 전체 무게의 절반(W/2)! 가장 흔한 2배 실수 지점"
        },
        {
          "term": "ms",
          "label": "%MS = (RF / MS) × 100 (약한 손 기준)",
          "kind": "이해",
          "note": "오른손잡이는 왼손(약한 손) 최대근력(MS) 기준. %MS < 10%이면 국소 근육 피로가 거의 없음"
        },
        {
          "term": "time",
          "label": "적정작업시간(초) = 671,120 × %MS^(−2.222)",
          "kind": "암기",
          "note": "작업강도가 2배 오르면 지속 가능 시간은 약 1/4.7로 급락하는 거듭제곱 감쇠(단위: 초)"
        },
        {
          "term": "hr1",
          "label": "HR(30~60초) > 110 bpm",
          "kind": "암기",
          "note": "작업 종료 직후 30~60초 구간 평균 맥박이 분당 110회를 초과하면 초기 심장부하 과다"
        },
        {
          "term": "hrdiff",
          "label": "HR(60~90초) − HR(150~180초) < 10 bpm",
          "kind": "이해",
          "note": "Brouha 교정판: 1분대(60~90초)에서 3분대(150~180초)로 갈 때 심박수 '감소폭'이 10회 미만(안 떨어짐)이면 심한 전신피로!"
        }
      ],
      "variables": [
        {
          "sym": "RF",
          "name": "요구 근력 (Required Force)",
          "unit": "kp (= kgf)",
          "warn": "1 kp = 질량 1 kg에 작용하는 중력. 두 손으로 W kg을 들면 한 손 RF = W / 2"
        },
        {
          "sym": "MS",
          "name": "약한 손 최대근력",
          "unit": "kp",
          "warn": "항상 약한 쪽 손 기준(오른손잡이→왼손, 왼손잡이→오른손)"
        },
        {
          "sym": "t",
          "name": "적정 지속작업시간",
          "unit": "초(sec)",
          "warn": "분(min)이 아니라 초(sec)! 60으로 나눠 분 단위로 환산"
        },
        {
          "sym": "HR₁, HR₂, HR₃",
          "name": "회복기 심박수 3구간",
          "unit": "bpm",
          "warn": "측정 구간은 30~60초, 60~90초, 150~180초 (120~150초는 측정 구간 아님!)"
        }
      ],
      "unit_check": "%MS = (kp / kp) × 100 = %,  HR 차이 = bpm − bpm = bpm",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w13_local_ms_heartrate.html",
        "fallback_svg": "../../figures/w13_heartrate_recovery.svg",
        "media_slot": "w13/w13_heartrate_recovery.mp4",
        "media_available": null
      },
      "worked_example": {
        "prompt": "(1) 약한 손 최대근력 45 kp인 근로자가 18 kg 상자를 양손으로 들 때 %MS와 적정작업시간(초)은? (2) 작업 종료 후 HR(30~60초)=122, HR(60~90초)=114, HR(150~180초)=108 bpm이면 전신피로 판정은?",
        "steps": [
          "양손 들기 한 손 소요근력: RF = 18 / 2 = 9 kp → %MS = (9 / 45) × 100 = 20.0%",
          "적정작업시간: t = 671,120 × 20^(−2.222) = 862.8 ≈ 863초 (약 14.4분)",
          "Brouha 전신피로 판정: HR(30~60초) = 122 > 110 이고, HR(60~90초) − HR(150~180초) = 114 − 108 = 6 < 10 → 두 조건 모두 충족하므로 '심한 전신피로'!"
        ],
        "verify_expr": "round((18 / 2) / 45 * 100, 1) == 20.0 and round(671120 * pow(20, -2.222), 0) == 863 and (122 > 110 and (114 - 108) < 10)"
      },
      "traps": [
        "양손 들기 문제에서 W를 그대로 MS로 나누어 2배 큰 오답을 고르는 실수가 가장 많다 — 반드시 W ÷ 2!",
        "Brouha 회복 심박수 뺄셈 순서 주의: 일부 구 교안에 순서가 뒤바뀐 오타가 있으나, 물리적으로 회복 시 심박이 내려가므로 HR(60~90초) − HR(150~180초) < 10 (감소폭이 10 미만 = 회복 불량)이 올바른 식이다",
        "회복기 심박수 3대 측정 구간은 30~60초, 60~90초, 150~180초이며 '120~150초'는 측정 구간이 아니다(기출 빈출!)"
      ],
      "week": 13,
      "chapter_title": "개인보호구와 작업생리",
      "part": "Part III. 작업환경 관리",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    },
    {
      "id": "w14_sampling_law_calculators",
      "category": "법규",
      "title": "작업환경측정 인원·지역지점·주기·정도관리 · 허용소비량",
      "question": "동일작업 근로자가 33명일 때 몇 명을 측정하고, 체적 150 m³ 작업장의 납 1시간 허용소비량은 몇 g일까?",
      "usage": "산업안전보건법령 및 작업환경측정 고시에 따라 시료채취 근로자 수·지역시료 지점 수·측정 주기/최소간격·정도관리 합격기준·관리대상유해물질 허용소비량을 산정할 때",
      "mode": [
        "암기",
        "이해"
      ],
      "priority": 1,
      "source_tags": [
        "교재",
        "quiz"
      ],
      "stats": {
        "unique_q": 18,
        "total_appearances": 34,
        "last_year": 2022
      },
      "cross_refs": [
        "w02_loq_min_time",
        "w03_twa_denominator"
      ],
      "formula_parts": [
        {
          "kind": "term",
          "text": "N개인",
          "term": "headcount"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "const",
          "text": "2",
          "term": "headcount",
          "blank": "2"
        },
        {
          "kind": "sym",
          "text": " + ⌈(n − "
        },
        {
          "kind": "const",
          "text": "10",
          "term": "headcount",
          "blank": "10"
        },
        {
          "kind": "sym",
          "text": ") / "
        },
        {
          "kind": "const",
          "text": "5",
          "term": "headcount",
          "blank": "5"
        },
        {
          "kind": "sym",
          "text": "⌉ (≤ "
        },
        {
          "kind": "const",
          "text": "20",
          "term": "headcount",
          "blank": "20"
        },
        {
          "kind": "sym",
          "text": ")"
        },
        {
          "kind": "sep",
          "text": "   ,   "
        },
        {
          "kind": "term",
          "text": "허용소비량(g/h)",
          "term": "allow"
        },
        {
          "kind": "sym",
          "text": " = "
        },
        {
          "kind": "const",
          "text": "V/15",
          "term": "allow",
          "blank": "V/15"
        },
        {
          "kind": "sym",
          "text": " · "
        },
        {
          "kind": "const",
          "text": "2V/5",
          "term": "allow",
          "blank": "2V/5"
        },
        {
          "kind": "sym",
          "text": " · "
        },
        {
          "kind": "const",
          "text": "3V/2",
          "term": "allow",
          "blank": "3V/2"
        }
      ],
      "formula_terms": [
        {
          "term": "headcount",
          "label": "개인시료 N = 2 + ⌈(n−10)/5⌉ (상한 20명)",
          "kind": "암기",
          "note": "최고노출근로자 기본 2명(1명이면 1명), 10명 초과 시 매 5명당 +1명, 100명 초과 시 최대 20명"
        },
        {
          "term": "area",
          "label": "지역시료 지점 (기본 2, 50m² 이상 시 30m²당 +1)",
          "kind": "암기",
          "note": "단위작업장소 내 기본 2개 지점 동시 측정, 넓이 50 m² 이상이면 매 30 m²당 1개 지점 추가"
        },
        {
          "term": "cycle",
          "label": "측정주기 6개월/3개월/1년 · 최소간격 3개월/45일/6개월",
          "kind": "암기",
          "note": "일반 6개월(간격 3개월), 초과 3개월(간격 45일), 2회 연속 미만 1년(간격 6개월). 정도관리 75% 이상 적합!"
        },
        {
          "term": "allow",
          "label": "1시간당 허용소비량 (1종·납 V/15, 2종 2V/5, 3종 3V/2)",
          "kind": "암기",
          "note": "작업장 기적(V, m³)에 비례. 1종·납이 독성이 가장 높아 분모 15로 허용량이 가장 작음(V>150 m³는 150 적용)"
        }
      ],
      "variables": [
        {
          "sym": "n",
          "name": "동일작업 근로자 수",
          "unit": "명",
          "warn": "n = 1이면 1명, 2~10명은 2명, 11~15명은 3명, ..., 100명 초과는 최대 20명으로 조정 가능"
        },
        {
          "sym": "A",
          "name": "단위작업장소 면적",
          "unit": "m²",
          "warn": "50 m² 미만은 2개 지점, 50 m² 이상 시 30 m²당 1개 지점 추가(예: 50~79 m² → 3지점)"
        },
        {
          "sym": "V",
          "name": "작업장 기적(체적)",
          "unit": "m³",
          "warn": "바닥면에서 높이 4 m 초과 공간은 제외하며, 체적이 150 m³를 넘으면 150 m³로 계산"
        },
        {
          "sym": "QC",
          "name": "정도관리 적합률",
          "unit": "%",
          "warn": "분석·시료채취 분야별 75% 이상 적합 판정 시 합격(미달 시 재평가)"
        }
      ],
      "unit_check": "개인시료 = 명(정수 올림),  허용소비량 = (m³ × g/m³) = g/hr",
      "visual": {
        "type": "canvas-physics",
        "widget": "widgets/w14_sampling_law_calculators.html",
        "fallback_svg": "../../figures/w14_sampling_law.svg",
        "media_slot": "w14/w14_sampling_law.mp4",
        "media_available": null
      },
      "worked_example": {
        "prompt": "(1) 동일작업 근로자가 33명인 단위작업장소의 최소 개인시료 측정인원은? (2) 작업장 체적 V = 150 m³일 때 제1종(납)·제2종·제3종 관리대상유해물질의 1시간당 허용소비량(g)은?",
        "steps": [
          "개인시료 측정인원: 10명 초과분 = 33 − 10 = 23명 → 매 5명당 +1명 올림 ⌈23/5⌉ = 5명 추가 → N = 2 + 5 = 7명",
          "제1종 유기화합물·납 허용소비량: V / 15 = 150 / 15 = 10 g/hr",
          "제2종·제3종 유기화합물 허용소비량: 제2종 = 2×150 / 5 = 60 g/hr, 제3종 = 3×150 / 2 = 225 g/hr"
        ],
        "verify_expr": "(2 + ((33 - 10 + 4) - (33 - 10 + 4) % 5) / 5) == 7 and (150 / 15) == 10 and (2 * 150 / 5) == 60 and (3 * 150 / 2) == 225"
      },
      "traps": [
        "개인시료 100명 초과 상한은 '10명'이 아니라 '20명'이다 — 기출에서 10명으로 슬쩍 바꾼 오답 선지가 자주 나온다",
        "측정 주기와 최소 간격 짝: 6개월(최소 3개월) · 초과 시 3개월(최소 45일) · 2회 연속 미만 1년(최소 6개월). 발암성/특별관리물질은 1년 완화 제외!",
        "초과 시 3개월 주기 발동 기준: 화학적 인자는 노출기준 '2배 이상' 초과, 단 허가·특별관리·발암성(석면 등) 물질은 '1배라도 초과' 시 즉시 3개월!",
        "관리대상유해물질 허용소비량 산정 시 작업장 체적 V가 150 m³를 초과하더라도 150 m³를 상한으로 적용한다"
      ],
      "week": 14,
      "chapter_title": "산업안전보건법규와 관리제도",
      "part": "Part IV. 제도와 실무",
      "verified": true,
      "public_mode": true,
      "quizbank_url": "/quizbank/ih/"
    }
  ]
};
