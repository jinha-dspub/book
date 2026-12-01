window.IH_BOOK_DATA = {
  "meta": {
    "title": "만지면서 이해하는 산업위생 공식",
    "subtitle": "인터랙티브 HTML 학습북 · Phase 0 파일럿",
    "card_count": 3,
    "verified_count": 3,
    "public_mode": true
  },
  "chapters": [
    {
      "week": 6,
      "part": "Part II. 유해인자와 건강영향",
      "chapter_title": "소음·진동",
      "card_ids": [
        "w06_noise_dose"
      ]
    },
    {
      "week": 9,
      "part": "Part III. 작업환경 관리",
      "chapter_title": "산업환기 I — 유체역학·전체환기",
      "card_ids": [
        "w09_pitot_tp_sp_vp"
      ]
    },
    {
      "week": 10,
      "part": "Part III. 작업환경 관리",
      "chapter_title": "산업환기 II — 국소배기·덕트·송풍기",
      "card_ids": [
        "w10_dalla_valle"
      ]
    }
  ],
  "cards": [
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
    }
  ]
};
