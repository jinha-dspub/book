window.IH_BOOK_DATA = {
  "meta": {
    "title": "만지면서 이해하는 산업위생 공식",
    "subtitle": "인터랙티브 HTML 학습북 · Phase 1 핵심 7대 공식",
    "card_count": 7,
    "verified_count": 7,
    "public_mode": true
  },
  "chapters": [
    {
      "week": 2,
      "part": "Part I. 산업위생의 기초",
      "chapter_title": "작업환경측정 I — 입자·시료채취·분석",
      "card_ids": [
        "w02_particle_deposition"
      ]
    },
    {
      "week": 3,
      "part": "Part I. 산업위생의 기초",
      "chapter_title": "작업환경측정 II — 노출기준과 통계 판정",
      "card_ids": [
        "w03_twa_denominator"
      ]
    },
    {
      "week": 6,
      "part": "Part II. 유해인자와 건강영향",
      "chapter_title": "소음·진동",
      "card_ids": [
        "w06_noise_dose",
        "w06_db_addition"
      ]
    },
    {
      "week": 9,
      "part": "Part III. 작업환경 관리",
      "chapter_title": "산업환기 I — 유체역학·전체환기",
      "card_ids": [
        "w09_pitot_tp_sp_vp",
        "w09_dilution_derivation"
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
