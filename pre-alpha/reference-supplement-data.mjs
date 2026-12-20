// Source-backed reference migration from commit 3caf01f4c0a158ff04cd6689d216a5d3530a1268.
// Stack-up records synchronized with the reviewed stackup-data.js index.
// Preserve source precision, Contact Engineering labels, OCR text, and qualifications.
// Pure data only: no legacy overlays, storage, networking, or job-data writes.
export const SUPPLEMENT = {
  "provenance": {
    "repository": "bcocalc/bcocalc.github.io",
    "commit": "3caf01f4c0a158ff04cd6689d216a5d3530a1268",
    "sources": [
      "measurement.js",
      "measurement-card.html",
      "stackup-data.js",
      "dev/overlays/tapcalc-smartstop-reference.js",
      "dev/overlays/tapcalc-folding-head-reference.js",
      "overlays/tapcalc-field-manual.js"
    ],
    "note": "Literal migration of existing TapCalc references, not independent certification of source charts or field procedures."
  },
  "stackups": [
    {
      "id": "hot-tap-stackups-pdf-1",
      "name": "IP-100 Hot Tap Machine Specifications",
      "type": "Hot Tap Stack-Up",
      "range": "IP-100",
      "use": "Machine specifications and operating limits. See the original sheet.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 1,
      "dimensions": [],
      "weights": [],
      "notes": [],
      "text": "IP-100 hot tap machine. Scanned specification sheet. Verify pressure, temperature and other operating limits on the original PDF page."
    },
    {
      "id": "hot-tap-stackups-pdf-2",
      "name": "1\" 150# HOT TAP 12\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "1\", 12\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 2,
      "dimensions": [
        "15\"",
        "35\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "1\"",
        "12\""
      ],
      "weights": [
        "WEIGHT ~ 15 LBS",
        "WEIGHT ~ 34 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "15\" 35\" .75\" HEX DRIVE 2.38\" 3\" 1\" 150# HOT TAP 12\" IP-100 IP-100 HOUSING AND TWIST BIT WEIGHT ~ 15 LBS 12\" IP-100 TAPPING MACHINE WEIGHT ~ 34 LBS TOP VIEW NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-3",
      "name": "1\" 150# HOT TAP 18\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "1\", 18\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 3,
      "dimensions": [
        "21\"",
        "47\"",
        "18\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "1\""
      ],
      "weights": [
        "WEIGHT ~ 20 LBS",
        "WEIGHT ~ 50 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "21\" 47\" IP-100 HOUSING AND TWIST BIT WEIGHT ~ 20 LBS 18\" IP-100 TAPPING MACHINE WEIGHT ~ 50 LBS .75\" HEX DRIVE 2.38\" 3\" 1\" 150# HOT TAP 18\" IP-100 TOP VIEW NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-4",
      "name": "1\" 150# HOT TAP 24\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "1\", 24\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 4,
      "dimensions": [
        "27\"",
        "59\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "1\"",
        "24\""
      ],
      "weights": [
        "WEIGHT ~ 20 LBS",
        "WEIGHT ~ 65 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "27\" 59\" .75\" HEX DRIVE 2.38\" 3\" 1\" 150# HOT TAP 24\" IP-100 TOP VIEW IP-100 HOUSING AND TWIST BIT WEIGHT ~ 20 LBS 24\" IP-100 TAPPING MACHINE WEIGHT ~ 65 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-5",
      "name": "1\" 150# HOT TAP 30\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "1\", 30\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 5,
      "dimensions": [
        "33\"",
        "71\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "1\"",
        "30\""
      ],
      "weights": [
        "WEIGHT ~ 25 LBS",
        "WEIGHT ~ 85 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "33\" 71\" .75\" HEX DRIVE 2.38\" 3\" 1\" 150# HOT TAP 30\" IP-100 TOP VIEW IP-100 HOUSING AND TWIST BIT WEIGHT ~ 25 LBS 30\" IP-100 TAPPING MACHINE WEIGHT ~ 85 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-6",
      "name": "1\" 300#/600# HOT TAP 12\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "1\", 12\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 6,
      "dimensions": [
        "16\"",
        "35\"",
        "12\"",
        ".74\"",
        "2.38\"",
        "3\"",
        "1\""
      ],
      "weights": [
        "WEIGHT ~ 15 LBS",
        "WEIGHT ~ 34 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "16\" 35\" IP-100 HOUSING AND TWIST BIT WEIGHT ~ 15 LBS 12\" IP-100 TAPPING MACHINE WEIGHT ~ 34 LBS .74\" 2.38\" 3\" TOP VIEW 1\" 300#/600# HOT TAP 12\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-7",
      "name": "1\" 300#/600# HOT TAP 18\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "1\", 18\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 7,
      "dimensions": [
        "22\"",
        "47\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "18\"",
        "1\""
      ],
      "weights": [
        "WEIGHT ~ 20 LBS",
        "WEIGHT ~ 50 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "22\" 47\" .75\" HEX DRIVE 2.38\" 3\" TOP VIEW IP-100 HOUSING AND TWIST BIT WEIGHT ~ 20 LBS 18\" IP-100 TAPPING MACHINE WEIGHT ~ 50 LBS 18\" IP-100 TAPPING MACHINE WEIGHT ~ 50 LBS 18\" IP-100 TAPPING MACHINE WEIGHT ~ 50 LBS 1\" 300#/600# HOT TAP 18\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-8",
      "name": "1\" 300#/600# HOT TAP 24\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "1\", 24\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 8,
      "dimensions": [
        "28\"",
        "59\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "1\"",
        "24\""
      ],
      "weights": [
        "WEIGHT ~ 20 LBS",
        "WEIGHT ~ 65 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "28\" 59\" .75\" HEX DRIVE 2.38\" 3\" TOP VIEW 1\" 300#/600# HOT TAP 24\" IP-100 IP-100 HOUSING AND DRILL BIT WEIGHT ~ 20 LBS 24\" IP-100 TAPPING MACHINE WEIGHT ~ 65 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-9",
      "name": "1\" 300#/600# HOT TAP 30\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "1\", 30\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 9,
      "dimensions": [
        "34\"",
        "71\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "30\"",
        "1\""
      ],
      "weights": [
        "WEIGHT ~ 25 LBS",
        "WEIGHT ~ 85 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "34\" 71\" .75\" HEX DRIVE 2.38\" 3\" TOP VIEW IP-100 HOUSING AND TWIST BIT WEIGHT ~ 25 LBS 30\" IP-100 TAPPING MACHINE WEIGHT ~ 85 LBS 1\" 300#/600# HOT TAP 30\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-10",
      "name": "1\" THREADED HOT TAP 12\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "1\", 12\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 10,
      "dimensions": [
        "15\"",
        "35\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "1\"",
        "12\""
      ],
      "weights": [
        "WEIGHT ~ 34 LBS",
        "WEIGHT ~ 15 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "15\" 35\" .75\" HEX DRIVE 2.38\" 3\" 1\" THREADED HOT TAP 12\" IP-100 12\" IP-100 TAPPING MACHINE WEIGHT ~ 34 LBS IP-100 HOUSING AND TWIST BIT WEIGHT ~ 15 LBS TOP VIEW NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-11",
      "name": "1\" THREADED HOT TAP 18\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "1\", 18\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 11,
      "dimensions": [
        "21\"",
        "47\"",
        "3\"",
        "1\"",
        "18\""
      ],
      "weights": [
        "WEIGHT ~ 20 LBS",
        "WEIGHT ~ 50 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "21\" 47\" .75 HEX DRIVE 2.38 3\" 1\" THREADED HOT TAP 18\" IP-100 IP-100 HOUSING AND TWIST BIT WEIGHT ~ 20 LBS 18\" IP-100 TAPPING MACHINE WEIGHT ~ 50 LBS TOP VIEW NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-12",
      "name": "1\" THREADED HOT TAP 24\" T-101",
      "type": "Hot Tap Stack-Up",
      "range": "1\", 24\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 12,
      "dimensions": [
        "27\"",
        "59\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "1\"",
        "24\""
      ],
      "weights": [
        "WEIGHT ~ 20 LBS",
        "WEIGHT ~ 65 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "27\" 59\" .75\" HEX DRIVE 2.38\" 3\" TOP VIEW 1\" THREADED HOT TAP 24\" T-101 IP-100 HOUSING AND TWIST BIT WEIGHT ~ 20 LBS 24\" IP-100 TAPPING MACHINE WEIGHT ~ 65 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-13",
      "name": "1\" THREADED HOT TAP 30\" IP 100",
      "type": "Hot Tap Stack-Up",
      "range": "1\", 30\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 13,
      "dimensions": [
        "1\"",
        "30\""
      ],
      "weights": [
        "WEIGHT ~ 25 LBS",
        "WEIGHT ~ 85 LBS"
      ],
      "notes": [
        "NOTE: ALL WEIGHTS AND",
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START"
      ],
      "text": "33 71 .75 HEX DRIVE 2.38 TOP VIEW 1\" THREADED HOT TAP 30\" IP 100 IP-100 HOUSING AND TWIST BIT WEIGHT ~ 25 LBS 30\" IP-100 TAPPING MACHINE WEIGHT ~ 85 LBS NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE. NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB."
    },
    {
      "id": "hot-tap-stackups-pdf-14",
      "name": "1.5\" 150# HOT TAP 12\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "1.5\", 12\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 14,
      "dimensions": [
        "7\"",
        "35\"",
        "12\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "1.5\""
      ],
      "weights": [
        "WEIGHT ~ 34 LBS",
        "WEIGHT ~ 10 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "7\" 35\" 12\" IP-100 TAPPING MACHINE WEIGHT ~ 34 LBS IP-100 HOUSING AND TWIST BIT WEIGHT ~ 10 LBS .75\" HEX DRIVE 2.38\" 3\" TOP VIEW 1.5\" 150# HOT TAP 12\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-15",
      "name": "1.5\" 150# HOT TAP 18\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "1.5\", 18\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 15,
      "dimensions": [
        "7\"",
        "47\"",
        "18\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "1.5\""
      ],
      "weights": [
        "WEIGHT ~ 50 LBS",
        "WEIGHT ~ 10 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "7\" 47\" 18\" IP-100 TAPPING MACHINE WEIGHT ~ 50 LBS .75\" HEX DRIVE 2.38\" 3\" TOP VIEW IP-100 HOUSING AND TWIST BIT WEIGHT ~ 10 LBS 1.5\" 150# HOT TAP 18\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-16",
      "name": "1.5\" 150# HOT TAP 24\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "1.5\", 24\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 16,
      "dimensions": [
        "7\"",
        "59\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "24\"",
        "1.5\""
      ],
      "weights": [
        "WEIGHT ~ 65 LBS",
        "WEIGHT ~ 10 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "7\" 59\" .75\" HEX DRIVE 2.38\" 3\" TOP VIEW 24\" IP-100 TAPPING MACHINE WEIGHT ~ 65 LBS IP-100 HOUSING AND TWIST BIT WEIGHT ~ 10 LBS 1.5\" 150# HOT TAP 24\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-17",
      "name": "1.5\" 150# HOT TAP 30\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "1.5\", 30\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 17,
      "dimensions": [
        "7\"",
        "71\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "30\"",
        "1.5\""
      ],
      "weights": [
        "WEIGHT ~ 85 LBS",
        "WEIGHT ~ 10 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "7\" 71\" .75\" HEX DRIVE 2.38\" 3\" 30\" IP-100 TAPPING MACHINE WEIGHT ~ 85 LBS IP-100 HOUSING AND TWIST BIT WEIGHT ~ 10 LBS 1.5\" 150# HOT TAP 30\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-18",
      "name": "1.5\" 300# HOT TAP 12\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "1.5\", 12\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 18,
      "dimensions": [
        "7\"",
        "35\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "12\"",
        "1.5\""
      ],
      "weights": [
        "WEIGHT ~ 10 LBS",
        "WEIGHT ~ 34 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "7\" 35\" IP-100 HOUSING AND TWIST BIT WEIGHT ~ 10 LBS .75\" HEX DRIVE 2.38\" 3\" TOP VIEW 12\" IP-100 TAPPING MACHINE WEIGHT ~ 34 LBS 1.5\" 300# HOT TAP 12\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-19",
      "name": "1.5\" 300# HOT TAP 18\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "1.5\", 18\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 19,
      "dimensions": [
        "7\"",
        "47\"",
        "18\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "1.5\""
      ],
      "weights": [
        "WEIGHT ~ 50 LBS",
        "WEIGHT ~ 10 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "7\" 47\" 18\" IP-100 TAPPING MACHINE WEIGHT ~ 50 LBS .75\" HEX DRIVE 2.38\" 3\" TOP VIEW IP-100 HOUSING AND TWIST BIT WEIGHT ~ 10 LBS 1.5\" 300# HOT TAP 18\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-20",
      "name": "1.5\" HOT TAP 24\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "1.5\", 24\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 20,
      "dimensions": [
        "7\"",
        "59\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "24\"",
        "1.5\""
      ],
      "weights": [
        "WEIGHT ~ 65 LBS",
        "WEIGHT ~ 15 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "7\" 59\" .75\" HEX DRIVE 2.38\" 3\" TOP VIEW 24\" IP-100 TAPPING MACHINE WEIGHT ~ 65 LBS IP-100 HOUSING WITH TWIST BIT WEIGHT ~ 15 LBS 1.5\" HOT TAP 24\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-21",
      "name": "1.5\" 300# HOT TAP 30\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "1.5\", 30\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 21,
      "dimensions": [
        "7\"",
        "71\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "30\"",
        "1.5\""
      ],
      "weights": [
        "WEIGHT ~ 85 LBS",
        "WEIGHT ~ 15 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "7\" 71\" .75\" HEX DRIVE 2.38\" 3\" TOP VIEW 30\" IP-100 TAPPING MACHINE WEIGHT ~ 85 LBS IP-100 HOUSING AND TWIST BIT WEIGHT ~ 15 LBS 1.5\" 300# HOT TAP 30\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-22",
      "name": "1.5\" 600# HOT TAP 12\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "1.5\", 12\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 22,
      "dimensions": [
        "7\"",
        "35\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "12\"",
        "1.5\""
      ],
      "weights": [
        "WEIGHT ~ 10 LBS",
        "WEIGHT ~ 34 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "7\" 35\" IP-100 HOUSING AND TWIST BIT WEIGHT ~ 10 LBS .75\" HEX DRIVE 2.38\" 3\" TOP VIEW 12\" IP-100 TAPPING MACHINE WEIGHT ~ 34 LBS 1.5\" 600# HOT TAP 12\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-23",
      "name": "1.5\" 600# HOT TAP 18\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "1.5\", 18\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 23,
      "dimensions": [
        "7\"",
        "47\"",
        "18\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "1.5\""
      ],
      "weights": [
        "WEIGHT ~ 50 LBS",
        "WEIGHT ~ 10 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "7\" 47\" 18\" IP-100 TAPPING MACHINE WEIGHT ~ 50 LBS .75\" HEX DRIVE 2.38\" 3\" TOP VIEW IP-100 HOUSING AND TWIST BIT WEIGHT ~ 10 LBS 1.5\" 600# HOT TAP 18\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-24",
      "name": "1\" 600# HOT TAP 24\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "1\", 24\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 24,
      "dimensions": [
        "7\"",
        "59\"",
        "24\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "1\""
      ],
      "weights": [
        "WEIGHT ~ 65 LBS",
        "WEIGHT 15 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "7\" 59\" 24\" IP-100 TAPPING MACHINE WEIGHT ~ 65 LBS .75\" HEX DRIVE 2.38\" 3\" TOP VIEW IP-100 HOUSING AND TWIST BIT WEIGHT 15 LBS 1\" 600# HOT TAP 24\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-25",
      "name": "1.5\" HOT TAP 30\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "1.5\", 30\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 25,
      "dimensions": [
        "7\"",
        "71\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "30\"",
        "1.5\""
      ],
      "weights": [
        "WEIGHT ~ 85 LBS",
        "WEIGHT ~ 15 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "7\" 71\" .75\" HEX DRIVE 2.38\" 3\" TOP VIEW 30\" IP-100 TAPPING MACHINE WEIGHT ~ 85 LBS IP-100 HOUSING AND TWIST BIT WEIGHT ~ 15 LBS 1.5\" HOT TAP 30\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-26",
      "name": "1.5\" THREADED HOT TAP 12\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "1.5\", 12\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 26,
      "dimensions": [
        "6\"",
        "35\"",
        "12\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "1.5\""
      ],
      "weights": [
        "WEIGHT ~ 34 LBS",
        "WEIGHT ~ 5 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "6\" 35\" 12\" IP-100 TAPPING MACHINE WEIGHT ~ 34 LBS IP-100 HOUSING AND TWIST BIT WEIGHT ~ 5 LBS .75\" HEX DRIVE 2.38\" 3\" 1.5\" THREADED HOT TAP 12\" IP-100 TOP VIEW NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-27",
      "name": "1.5\" THREADED HOT TAP 18\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "1.5\", 18\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 27,
      "dimensions": [
        "6\"",
        "47\"",
        "18\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "1.5\""
      ],
      "weights": [
        "WEIGHT ~ 50 LBS",
        "WEIGHT 5 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "6\" 47\" 18\" IP-100 TAPPING MACHINE WEIGHT ~ 50 LBS .75\" HEX DRIVE 2.38\" 3\" TOP VIEW IP-100 HOUSING AND TWIST BIT WEIGHT 5 LBS 1.5\" THREADED HOT TAP 18\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-28",
      "name": "1.5\" THREADED HOT TAP 24\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "1.5\", 24\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 28,
      "dimensions": [
        "6\"",
        "59\"",
        "24\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "1.5\""
      ],
      "weights": [
        "WEIGHT ~ 65 LBS",
        "WEIGHT ~ 5 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "6\" 59\" 24\" IP-100 TAPPING MACHINE WEIGHT ~ 65 LBS .75\" HEX DRIVE 2.38\" 3\" TOP VIEW IP-100 HOUSING AND TWIST BIT WEIGHT ~ 5 LBS 1.5\" THREADED HOT TAP 24\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-29",
      "name": "1.5\" THREADED HOT TAP 30\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "1.5\", 30\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 29,
      "dimensions": [
        "6\"",
        "71\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "30\"",
        "1.5\""
      ],
      "weights": [
        "WEIGHT ~ 85 LBS",
        "WEIGHT ~ 5 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "6\" 71\" .75\" HEX DRIVE 2.38\" 3\" TOP VIEW 30\" IP-100 TAPPING MACHINE WEIGHT ~ 85 LBS IP-100 HOUSING AND TWIST BIT WEIGHT ~ 5 LBS 1.5\" THREADED HOT TAP 30\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-30",
      "name": "2\" 150# HOT TAP 12\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "2\", 12\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 30,
      "dimensions": [
        "6\"",
        "35\"",
        "12\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "2\""
      ],
      "weights": [
        "WEIGHT ~ 35 LBS",
        "WEIGHT ~ 10 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "6\" 35\" 12\" IP-100 TAPPING MACHINE WEIGHT ~ 35 LBS .75\" HEX DRIVE 2.38\" 3\" TOP VIEW IP-100 HOUSING AND TWIST BIT WEIGHT ~ 10 LBS 2\" 150# HOT TAP 12\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-31",
      "name": "2\" 150# HOT TAP 18\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "2\", 18\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 31,
      "dimensions": [
        "6\"",
        "47\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "18\"",
        "2\""
      ],
      "weights": [
        "WEIGHT ~ 50 LBS",
        "WEIGHT ~ 15 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "6\" 47\" .75\" HEX DRIVE 2.38\" 3\" TOP VIEW 18\" IP-100 TAPPING MACHINE WEIGHT ~ 50 LBS IP-100 HOUSING AND TWIST BIT WEIGHT ~ 15 LBS 2\" 150# HOT TAP 18\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-32",
      "name": "2\" 150# HOT TAP 24\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "2\", 24\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 32,
      "dimensions": [
        "6\"",
        "59\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "24\"",
        "2\""
      ],
      "weights": [
        "WEIGHT ~ 15 LBS",
        "WEIGHT ~ 65 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "6\" 59\" IP-100 HOUSING AND TWIST BIT WEIGHT ~ 15 LBS .75\" HEX DRIVE 2.38\" 3\" TOP VIEW 24\" IP-100 TAPPING MACHINE WEIGHT ~ 65 LBS 2\" 150# HOT TAP 24\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-33",
      "name": "2\" 150# HOT TAP 30\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "2\", 30\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 33,
      "dimensions": [
        "6\"",
        "71\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "30\"",
        "2\""
      ],
      "weights": [
        "WEIGHT ~ 85 LBS",
        "WEIGHT ~ 15 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "6\" 71\" .75\" HEX DRIVE 2.38\" 3\" 30\" IP-100 TAPPING MACHINE WEIGHT ~ 85 LBS IP-100 HOUSING AND TWIST BIT WEIGHT ~ 15 LBS 2\" 150# HOT TAP 30\" IP-100 TOP VIEW NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-34",
      "name": "2\" 300# HOT TAP 12\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "2\", 12\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 34,
      "dimensions": [
        "7\"",
        "35\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "12\"",
        "2\""
      ],
      "weights": [
        "WEIGHT ~ 34 LBS",
        "WEIGHT ~ 10 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "7\" 35\" .75\" 2.38\" 3\" TOP VIEW 12\" IP-100 TAPPING MACHINE WEIGHT ~ 34 LBS IP-100 HOUSING AND TWIST BIT WEIGHT ~ 10 LBS 2\" 300# HOT TAP 12\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-35",
      "name": "2\" 300# HOT TAP 18\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "2\", 18\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 35,
      "dimensions": [
        "7\"",
        "47\"",
        "18\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "2\""
      ],
      "weights": [
        "WEIGHT ~ 50 LBS",
        "WEIGHT ~ 20 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "7\" 47\" 18\" IP-100 TAPPING MACHINE WEIGHT ~ 50 LBS .75\" HEX DRIVE 2.38\" 3\" TOP VIEW IP-100 HOUSING AND TWIST BIT WEIGHT ~ 20 LBS 2\" 300# HOT TAP 18\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-36",
      "name": "2\" 300# HOT TAP 24\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "2\", 24\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 36,
      "dimensions": [
        "7\"",
        "59\"",
        "24\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "2\""
      ],
      "weights": [
        "WEIGHT ~ 65 LBS",
        "WEIGHT ~ 20 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "7\" 59\" 24\" IP-100 TAPPING MACHINE WEIGHT ~ 65 LBS IP-100 HOUSING AND TWIST BIT WEIGHT ~ 20 LBS .75\" HEX DRIVE 2.38\" 3\" TOP VIEW 2\" 300# HOT TAP 24\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-37",
      "name": "2\" 300# HOT TAP 30\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "2\", 30\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 37,
      "dimensions": [
        "7\"",
        "71\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "30\"",
        "2\""
      ],
      "weights": [
        "WEIGHT ~ 85 LBS",
        "WEIGHT ~ 20 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "7\" 71\" .75\" HEX DRIVE 2.38\" 3\" TOP VIEW 30\" IP-100 TAPPING MACHINE WEIGHT ~ 85 LBS IP-100 HOUSING AND TWIST BIT WEIGHT ~ 20 LBS 2\" 300# HOT TAP 30\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-38",
      "name": "2\" 600# HOT TAP 18\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "2\", 18\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 38,
      "dimensions": [
        "7\"",
        "47\"",
        "18\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "2\""
      ],
      "weights": [
        "WEIGHT ~ 50 LBS",
        "WEIGHT ~ 20 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "7\" 47\" 18\" IP-100 TAPPING MACHINE WEIGHT ~ 50 LBS .75\" HEX DRIVE 2.38\" 3\" TOP VIEW IP-100 HOUSING AND TWIST BIT WEIGHT ~ 20 LBS 2\" 600# HOT TAP 18\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-39",
      "name": "2\" 600# HOT TAP 24\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "2\", 24\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 39,
      "dimensions": [
        "7\"",
        "59\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "24\"",
        "2\""
      ],
      "weights": [
        "WEIGHT ~ 65 LBS",
        "WEIGHT ~ 20 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "7\" 59\" .75\" HEX DRIVE 2.38\" 3\" TOP VIEW 24\" IP-100 TAPPING MACHINE WEIGHT ~ 65 LBS IP-100 HOUSING AND TWIST BIT WEIGHT ~ 20 LBS 2\" 600# HOT TAP 24\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-40",
      "name": "2\" 600# HOT TAP 30\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "2\", 30\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 40,
      "dimensions": [
        "7\"",
        "71\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "24\"",
        "2\"",
        "30\""
      ],
      "weights": [
        "WEIGHT ~ 85 LBS",
        "WEIGHT ~ 20 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "7\" 71\" .75\" HEX DRIVE 2.38\" 3\" TOP VIEW 24\" IP-100 TAPPING MACHINE WEIGHT ~ 85 LBS IP-100 HOUSING AND TWIST BIT WEIGHT ~ 20 LBS 2\" 600# HOT TAP 30\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-41",
      "name": "2\" THREADED HOT TAP 12\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "2\", 12\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 41,
      "dimensions": [
        "5\"",
        "35\"",
        "12\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "2\""
      ],
      "weights": [
        "WEIGHT ~ 34 LBS",
        "WEIGHT ~ 5 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "5\" 35\" 12\" IP-100 TAPPING MACHINE WEIGHT ~ 34 LBS IP-100 HOUSING AND TWIST BIT WEIGHT ~ 5 LBS .75\" HEX DRIVE 2.38\" 3\" TOP VIEW 2\" THREADED HOT TAP 12\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-42",
      "name": "2\" THREADED HOT TAP 18\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "2\", 18\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 42,
      "dimensions": [
        "5\"",
        "47\"",
        "18\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "2\""
      ],
      "weights": [
        "WEIGHT ~ 50 LBS",
        "WEIGHT ~ 10 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "5\" 47\" 18\" IP-100 TAPPING MACHINE WEIGHT ~ 50 LBS .75\" HEX DRIVE 2.38\" 3\" TOP VIEW IP-100 HOUSING AND TWIST BIT WEIGHT ~ 10 LBS 2\" THREADED HOT TAP 18\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-43",
      "name": "2\" THREADED HOT TAP 24\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "2\", 24\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 43,
      "dimensions": [
        "5\"",
        "59\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "24\"",
        "2\""
      ],
      "weights": [
        "WEIGHT ~ 10 LBS",
        "WEIGHT ~ 65 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "5\" 59\" IP-100 HOUSING AND TWIST BIT WEIGHT ~ 10 LBS .75\" HEX DRIVE 2.38\" 3\" TOP VIEW 24\" IP-100 TAPPING MACHINE WEIGHT ~ 65 LBS 2\" THREADED HOT TAP 24\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-44",
      "name": "2\" 600# HOT TAP IP- 600",
      "type": "Hot Tap Stack-Up",
      "range": "2\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 44,
      "dimensions": [
        "5\"",
        "71\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "30\"",
        "2\""
      ],
      "weights": [
        "WEIGHT ~ 85 LBS",
        "WEIGHT ~ 20 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "5\" 71\" .75\" HEX DRIVE 2.38\" 3\" TOP VIEW 30\" IP-100 TAPPING MACHINE WEIGHT ~ 85 LBS IP-100 HOUSING AND TWIST BIT WEIGHT ~ 20 LBS 2\" 600# HOT TAP IP- 600 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-45",
      "name": "3\" 150# HOT TAP 18\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "3\", 18\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 45,
      "dimensions": [
        "8\"",
        "47\"",
        "18\"",
        ".75\"",
        "2.38\"",
        "3\""
      ],
      "weights": [
        "WEIGHT ~ 50 LBS",
        "WEIGHT ~ 25 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "8\" 47\" 18\" IP-100 TAPPING MACHINE WEIGHT ~ 50 LBS IP-100 HOUSING WITH HOLESAW ASSEMBLY WEIGHT ~ 25 LBS .75\" HEX DRIVE 2.38\" 3\" TOP VIEW 3\" 150# HOT TAP 18\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-46",
      "name": "3\" 150# HOT TAP 24\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "3\", 24\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 46,
      "dimensions": [
        "8\"",
        "59\"",
        "24\"",
        ".75\"",
        "2.38\"",
        "3\""
      ],
      "weights": [
        "WEIGHT ~ 65 LBS",
        "WEIGHT ~ 25 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "8\" 59\" 24\" IP-100 TAPPING MACHINE WEIGHT ~ 65 LBS IP-100 HOUSING WITH HOLESAW ASSEMBLY WEIGHT ~ 25 LBS .75\" HEX DRIVE 2.38\" 3\" TOP VIEW 3\" 150# HOT TAP 24\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-47",
      "name": "3\" 150# HOT TAP 30\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "3\", 30\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 47,
      "dimensions": [
        "8\"",
        "71\"",
        "30\"",
        ".75\"",
        "2.38\"",
        "3\""
      ],
      "weights": [
        "WEIGHT ~ 85 LBS",
        "WEIGHT ~ 25 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "8\" 71\" 30\" IP-100 TAPPING MACHINE WEIGHT ~ 85 LBS IP-100 HOUSING WITH HOLESAW ASSEMBLY WEIGHT ~ 25 LBS .75\" HEX DRIVE 2.38\" 3\" TOP VIEW 3\" 150# HOT TAP 30\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-48",
      "name": "2\" 300# HOT TAP 18\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "2\", 18\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 48,
      "dimensions": [
        "9\"",
        "47\"",
        "18\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "2\""
      ],
      "weights": [
        "WEIGHT ~ 50 LBS",
        "WEIGHT ~ 25 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "9\" 47\" 18\" IP-100 TAPPING MACHINE WEIGHT ~ 50 LBS .75\" HEX DRIVE 2.38\" 3\" TOP VIEW IP-100 HOUSING WITH HOLESAW ASSEMBLY WEIGHT ~ 25 LBS 2\" 300# HOT TAP 18\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-49",
      "name": "3\" 300# HOT TAP 24\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "3\", 24\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 49,
      "dimensions": [
        "9\"",
        "59\"",
        "24\"",
        ".75\"",
        "2.38\"",
        "3\""
      ],
      "weights": [
        "WEIGHT ~ 65 LBS",
        "WEIGHT ~ 25 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "9\" 59\" 24\" IP-100 TAPPING MACHINE WEIGHT ~ 65 LBS IP-100 HOUSING WITH HOLESAW ASSEMBLY WEIGHT ~ 25 LBS .75\" HEX DRIVE 2.38\" 3\" TOP VIEW 3\" 300# HOT TAP 24\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-50",
      "name": "3\" 300# HOT TAP 24\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "3\", 24\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 50,
      "dimensions": [
        "9\"",
        "71\"",
        "30\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "24\""
      ],
      "weights": [
        "WEIGHT ~ 85 LBS",
        "WEIGHT ~ 25 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "9\" 71\" 30\" IP-100 TAPPING MACHINE WEIGHT ~ 85 LBS IP-100 HOUSING WITH HOLESAW ASSEMBLY WEIGHT ~ 25 LBS .75\" HEX DRIVE 2.38\" 3\" TOP VIEW 3\" 300# HOT TAP 24\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-51",
      "name": "3\" 600# HOT TAP 18\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "3\", 18\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 51,
      "dimensions": [
        "9\"",
        "47\"",
        "18\"",
        ".75\"",
        "2.38\"",
        "3\""
      ],
      "weights": [
        "WEIGHT ~ 50 LBS",
        "WEIGHT ~ 25 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "9\" 47\" TOP VIEW 18\" IP-100 TAPPING MACHINE WEIGHT ~ 50 LBS IP-100 HOUSING WITH HOLESAW ASSEMBLY WEIGHT ~ 25 LBS .75\" HEX DRIVE 2.38\" 3\" 3\" 600# HOT TAP 18\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-52",
      "name": "3\" 600# HOT TAP 24\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "3\", 24\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 52,
      "dimensions": [
        "9\"",
        "59\"",
        "24\"",
        ".75\"",
        "2.38\"",
        "3\""
      ],
      "weights": [
        "WEIGHT ~ 65 LBS",
        "WEIGHT ~ 25 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "9\" 59\" TOP VIEW 24\" IP-100 TAPPING MACHINE WEIGHT ~ 65 LBS IP-100 HOUSING WITH HOLESAW ASSEMBLY WEIGHT ~ 25 LBS .75\" HEX DRIVE 2.38\" 3\" 3\" 600# HOT TAP 24\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-53",
      "name": "3\" 600# HOT TAP 30\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "3\", 30\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 53,
      "dimensions": [
        "9\"",
        "71\"",
        "30\"",
        ".75\"",
        "2.38\"",
        "3\""
      ],
      "weights": [
        "WEIGHT ~ 85",
        "WEIGHT ~ 25 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "9\" 71\" 30\" IP-100 TAPPING MACHINE WEIGHT ~ 85 IP-100 HOUSING WITH HOLESAW ASSEMBLY WEIGHT ~ 25 LBS .75\" HEX DRIVE 2.38\" 3\" TOP VIEW 3\" 600# HOT TAP 30\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-54",
      "name": "4\" 150# HOT TAP 18\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "4\", 18\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 54,
      "dimensions": [
        "9\"",
        "47\"",
        "18\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "4\""
      ],
      "weights": [
        "WEIGHT ~ 50 LBS",
        "WEIGHT ~ 25 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "9\" 47\" 18\" IP-100 TAPPING MACHINE WEIGHT ~ 50 LBS IP-100 HOUSING WITH HOLESAW ASSEMBLY WEIGHT ~ 25 LBS TOP VIEW .75\" HEX DRIVE 2.38\" 3\" 4\" 150# HOT TAP 18\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-55",
      "name": "4\" 150# HOT TAP 24\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "4\", 24\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 55,
      "dimensions": [
        "9\"",
        "59\"",
        "24\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "4\""
      ],
      "weights": [
        "WEIGHT ~ 65 LBS",
        "WEIGHT ~ 30 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "9\" 59\" TOP VIEW 24\" IP-100 TAPPING MACHINE WEIGHT ~ 65 LBS IP-100 HOUSING WITH HOLESAW ASSEMBLY WEIGHT ~ 30 LBS .75\" HEX DRIVE 2.38\" 3\" 4\" 150# HOT TAP 24\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-56",
      "name": "4\" 150# HOT TAP 30\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "4\", 30\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 56,
      "dimensions": [
        "9\"",
        "71\"",
        "30\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "4\""
      ],
      "weights": [
        "WEIGHT ~ 85 LBS",
        "WEIGHT ~ 30 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "9\" 71\" TOP VIEW 30\" IP-100 TAPPING MACHINE WEIGHT ~ 85 LBS IP-100 HOUSING WITH HOLESAW ASSEMBLY WEIGHT ~ 30 LBS .75\" HEX DRIVE 2.38\" 3\" 4\" 150# HOT TAP 30\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-57",
      "name": "4\" 300# HOT TAP 18\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "4\", 18\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 57,
      "dimensions": [
        "10\"",
        "47\"",
        "18\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "4\""
      ],
      "weights": [
        "WEIGHT ~ 50 LBS",
        "WEIGHT ~ 30 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "10\" 47\" TOP VIEW 18\" IP-100 TAPPING MACHINE WEIGHT ~ 50 LBS IP-100 HOUSING WITH HOLESAW ASSEMBLY WEIGHT ~ 30 LBS .75\" HEX DRIVE 2.38\" 3\" 4\" 300# HOT TAP 18\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-58",
      "name": "4\" 300# HOT TAP 24\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "4\", 24\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 58,
      "dimensions": [
        "10\"",
        "59\"",
        "24\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "4\""
      ],
      "weights": [
        "WEIGHT ~ 65 LBS",
        "WEIGHT ~ 30 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "10\" 59\" 24\" IP-100 TAPPING MACHINE WEIGHT ~ 65 LBS IP-100 HOUSING WITH HOLESAW ASSEMBLY WEIGHT ~ 30 LBS .75\" HEX DRIVE 2.38\" 3\" TOP VIEW 4\" 300# HOT TAP 24\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-59",
      "name": "4\" 300# HOT TAP 30\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "4\", 30\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 59,
      "dimensions": [
        "10\"",
        "71\"",
        "30\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "4\""
      ],
      "weights": [
        "WEIGHT ~ 85 LBS",
        "WEIGHT ~ 30 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "10\" 71\" 30\" IP-100 TAPPING MACHINE WEIGHT ~ 85 LBS IP-100 HOUSING WITH HOLESAW ASSEMBLY WEIGHT ~ 30 LBS .75\" HEX DRIVE 2.38\" 3\" TOP VIEW 4\" 300# HOT TAP 30\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-60",
      "name": "4\" 600# HOT TAP 24\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "4\", 24\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 60,
      "dimensions": [
        "10\"",
        "59\"",
        "24\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "4\""
      ],
      "weights": [
        "WEIGHT ~ 65 LBS",
        "WEIGHT ~ 35 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "10\" 59\" TOP VIEW 24\" IP-100 TAPPING MACHINE WEIGHT ~ 65 LBS IP-100 HOUSING WITH HOLESAW ASSEMBLY WEIGHT ~ 35 LBS .75\" HEX DRIVE 2.38\" 3\" 4\" 600# HOT TAP 24\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-61",
      "name": "4\" 600# HOT TAP 30\" IP-100",
      "type": "Hot Tap Stack-Up",
      "range": "4\", 30\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 61,
      "dimensions": [
        "10\"",
        "71\"",
        "30\"",
        ".75\"",
        "2.38\"",
        "3\"",
        "4\""
      ],
      "weights": [
        "WEIGHT ~ 85 LBS",
        "WEIGHT ~ 35 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "10\" 71\" TOP VIEW 30\" IP-100 TAPPING MACHINE WEIGHT ~ 85 LBS IP-100 HOUSING WITH HOLESAW ASSEMBLY WEIGHT ~ 35 LBS .75\" HEX DRIVE 2.38\" 3\" 4\" 600# HOT TAP 30\" IP-100 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-62",
      "name": "IP-152 Hot Tap Machine Specifications",
      "type": "Hot Tap Stack-Up",
      "range": "IP-152",
      "use": "Machine specifications and operating limits. See the original sheet.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 62,
      "dimensions": [],
      "weights": [],
      "notes": [],
      "text": "IP-152 hot tap machine. Scanned specification sheet. Verify pressure, temperature and other operating limits on the original PDF page."
    },
    {
      "id": "hot-tap-stackups-pdf-63",
      "name": "3\" 150# HOT TAP IP-152 (24\" TRAVEL)",
      "type": "Hot Tap Stack-Up",
      "range": "3\", 24\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 63,
      "dimensions": [
        "6\"",
        "41\"",
        "20\"",
        "14\"",
        "28\"",
        "3\"",
        "24\""
      ],
      "weights": [
        "WEIGHT ~ 30 LBS",
        "WEIGHT ~ 165 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "6\" 41\" 20\" 14\" 28\" TAPPING ADAPTOR AND CUTTER ASSEMBLY WEIGHT ~ 30 LBS 3\" 150# HOT TAP IP-152 (24\" TRAVEL) MEASURING ROD IP-152 TAPPING MACHINE WEIGHT ~ 165 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-64",
      "name": "3\" 150# HOT TAP IP-152 (30\" TRAVEL)",
      "type": "Hot Tap Stack-Up",
      "range": "3\", 30\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 64,
      "dimensions": [
        "47\"",
        "6\"",
        "14\"",
        "20\"",
        "34\"",
        "3\"",
        "30\""
      ],
      "weights": [
        "WEIGHT ~ 30 LBS",
        "WEIGHT ~ 250 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "47\" 6\" 14\" 20\" 34\" TAPPING ADAPTOR AND CUTTER ASSEMBLY WEIGHT ~ 30 LBS 3\" 150# HOT TAP IP-152 (30\" TRAVEL) MEASURING ROD IP-152 TAPPING MACHINE WEIGHT ~ 250 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-65",
      "name": "3\" 300# HOT TAP IP-152 (24\" TRAVEL)",
      "type": "Hot Tap Stack-Up",
      "range": "3\", 24\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 65,
      "dimensions": [
        "7\"",
        "41\"",
        "20\"",
        "14\"",
        "28\"",
        "3\"",
        "24\""
      ],
      "weights": [
        "WEIGHT ~ 40 LBS",
        "WEIGHT ~ 165 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "7\" 41\" TAPPING ADAPTOR AND CUTTER ASSEMBLY WEIGHT ~ 40 LBS 20\" 14\" IP-152 TAPPING MACHINE WEIGHT ~ 165 LBS 28\" MEASURING ROD 3\" 300# HOT TAP IP-152 (24\" TRAVEL) NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-66",
      "name": "3\" 300# HOT TAP IP-152 (30\" TRAVEL)",
      "type": "Hot Tap Stack-Up",
      "range": "3\", 30\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 66,
      "dimensions": [
        "7\"",
        "47\"",
        "20\"",
        "14\"",
        "34\"",
        "3\"",
        "30\""
      ],
      "weights": [
        "WEIGHT ~ 40 LBS",
        "WEIGHT ~ 250 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "7\" 47\" TAPPING ADAPTOR AND CUTTER ASSEMBLY WEIGHT ~ 40 LBS 20\" 14\" IP-152 TAPPING MACHINE WEIGHT ~ 250 LBS 34\" MEASURING ROD 3\" 300# HOT TAP IP-152 (30\" TRAVEL) NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-67",
      "name": "3\" 600# HOT TAP IP-152 (24\" TRAVEL)",
      "type": "Hot Tap Stack-Up",
      "range": "3\", 24\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 67,
      "dimensions": [
        "4\"",
        "41\"",
        "20\"",
        "14\"",
        "28\"",
        "3\"",
        "24\""
      ],
      "weights": [
        "WEIGHT ~ 250 LBS",
        "WEIGHT ~ 40 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "4\" 41\" IP-152 TAPPING MACHINE WEIGHT ~ 250 LBS TAPPING ADAPTOR AND CUTTER ASSEMBLY WEIGHT ~ 40 LBS 20\" 14\" 28\" MEASURING ROD 3\" 600# HOT TAP IP-152 (24\" TRAVEL) NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-68",
      "name": "3\" 600# HOT TAP IP-152 (30\" TRAVEL)",
      "type": "Hot Tap Stack-Up",
      "range": "3\", 30\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 68,
      "dimensions": [
        "4\"",
        "47\"",
        "20\"",
        "14\"",
        "34\"",
        "3\"",
        "30\""
      ],
      "weights": [
        "WEIGHT ~ 250 LBS",
        "WEIGHT ~ 40 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "4\" 47\" IP-152 TAPPING MACHINE WEIGHT ~ 250 LBS TAPPING ADAPTOR AND CUTTER ASSEMBLY WEIGHT ~ 40 LBS 20\" 14\" 34\" MEASURING ROD 3\" 600# HOT TAP IP-152 (30\" TRAVEL) NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-69",
      "name": "4\" 150# HOT TAP IP-152 (24\" TRAVEL)",
      "type": "Hot Tap Stack-Up",
      "range": "4\", 24\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 69,
      "dimensions": [
        "8\"",
        "41\"",
        "20\"",
        "14\"",
        "28\"",
        "4\"",
        "24\""
      ],
      "weights": [
        "WEIGHT ~ 165 LBS",
        "WEIGHT ~ 40 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "8\" 41\" IP-152 TAPPING MACHINE WEIGHT ~ 165 LBS TAPPING ADAPTOR AND CUTTER ASSEMBLY WEIGHT ~ 40 LBS 20\" 14\" 28\" MEASURING ROD 4\" 150# HOT TAP IP-152 (24\" TRAVEL) NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-70",
      "name": "4\" 150# HOT TAP IP-152 (30\" TRAVEL)",
      "type": "Hot Tap Stack-Up",
      "range": "4\", 30\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 70,
      "dimensions": [
        "8\"",
        "47\"",
        "20\"",
        "14\"",
        "34\"",
        "4\"",
        "30\""
      ],
      "weights": [
        "WEIGHT ~ 250 LBS",
        "WEIGHT ~ 40 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "8\" 47\" IP-152 TAPPING MACHINE WEIGHT ~ 250 LBS TAPPING ADAPTOR AND CUTTER ASSEMBLY WEIGHT ~ 40 LBS 20\" 14\" 34\" MEASURING ROD 4\" 150# HOT TAP IP-152 (30\" TRAVEL) NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-71",
      "name": "4\" 300# HOT TAP IP-152 (24\" TRAVEL)",
      "type": "Hot Tap Stack-Up",
      "range": "4\", 24\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 71,
      "dimensions": [
        "41\"",
        "6\"",
        "4\"",
        "24\"",
        "20\"",
        "14\"",
        "28\""
      ],
      "weights": [
        "WEIGHT ~ 165 LBS",
        "WEIGHT ~ 50 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "41\" 6\" 4\" 300#HOT TAP IP-152 (24\" TRAVEL) IP-152 TAPPING MACHINE WEIGHT ~ 165 LBS TAPPING ADAPTOR AND CUTTER ASSEMBLY WEIGHT ~ 50 LBS 20\" 14\" 28\" MEASURING ROD NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-72",
      "name": "4\" 300# HOT TAP IP-152 (30\" TRAVEL)",
      "type": "Hot Tap Stack-Up",
      "range": "4\", 30\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 72,
      "dimensions": [
        "47\"",
        "6\"",
        "4\"",
        "30\"",
        "20\"",
        "14\"",
        "34\""
      ],
      "weights": [
        "WEIGHT ~ 250 LBS",
        "WEIGHT ~ 50 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "47\" 6\" 4\" 300#HOT TAP IP-152 (30\" TRAVEL) IP-152 TAPPING MACHINE WEIGHT ~ 250 LBS TAPPING ADAPTOR AND CUTTER ASSEMBLY WEIGHT ~ 50 LBS 20\" 14\" 34\" MEASURING ROD NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-73",
      "name": "THE HOT TAP.",
      "type": "Hot Tap Stack-Up",
      "range": "41\", 2\", 20\", 14\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 73,
      "dimensions": [
        "41\"",
        "2\"",
        "20\"",
        "14\"",
        "28\"",
        "4\"",
        "24\""
      ],
      "weights": [
        "WEIGHT ~ 250 LBS",
        "WEIGHT ~ 15 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "41\" 2\" IP-152 TAPPING MACHINE WEIGHT ~ 250 LBS 20\" 14\" 28\" 4\" 600# HOT TAP IP-152 (24\" TRAVEL) MEASURING ROD ****BLIND FLANGE ADAPTOR IS USED DUE TO THE TRAVEL DISTANCE REQUIRED TO COMPLETE THE HOT TAP. WEIGHT ~ 15 LBS **** NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-74",
      "name": "THE HOT TAP.",
      "type": "Hot Tap Stack-Up",
      "range": "47\", 2\", 20\", 14\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 74,
      "dimensions": [
        "47\"",
        "2\"",
        "20\"",
        "14\"",
        "34\"",
        "4\"",
        "30\""
      ],
      "weights": [
        "WEIGHT ~ 250 LBS",
        "WEIGHT ~ 15 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "47\" 2\" IP-152 TAPPING MACHINE WEIGHT ~ 250 LBS 20\" 14\" 34\" 4\" 600# HOT TAP IP-152 (30\" TRAVEL) MEASURING ROD ****BLIND FLANGE ADAPTOR IS USED DUE TO THE TRAVEL DISTANCE REQUIRED TO COMPLETE THE HOT TAP. WEIGHT ~ 15 LBS **** NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-75",
      "name": "FOR 6\" HOT TAP WHEN",
      "type": "Hot Tap Stack-Up",
      "range": "6\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 75,
      "dimensions": [
        "9\"",
        "47\"",
        "20\"",
        "14\"",
        "34\"",
        "6\"",
        "30\""
      ],
      "weights": [
        "WEIGHT ~ 250 LBS",
        "WEIGHT ~ 60 LBS"
      ],
      "notes": [
        "NOTE: IP-152 IS USED",
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "9\" 47\" IP-152 TAPPING MACHINE WEIGHT ~ 250 LBS TAPPING ADAPTOR AND CUTTER ASSEMBLY WEIGHT ~ 60 LBS 20\" 14\" 34\" MEASURING ROD 6\" 150# HOT TAP IP-152 (30\" TRAVEL) NOTE: IP-152 IS USED FOR 6\" HOT TAP WHEN SIZE ON SIZE ONLY NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-76",
      "name": "FOR 6\" HOT TAP WHEN",
      "type": "Hot Tap Stack-Up",
      "range": "6\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 76,
      "dimensions": [
        "10\"",
        "47\"",
        "20\"",
        "14\"",
        "34\"",
        "6\"",
        "30\""
      ],
      "weights": [
        "WEIGHT ~ 250 LBS",
        "WEIGHT ~ 70 LBS"
      ],
      "notes": [
        "NOTE: IP-152 IS USED",
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "10\" 47\" IP-152 TAPPING MACHINE WEIGHT ~ 250 LBS TAPPING ADAPTOR AND CUTTER ASSEMBLY WEIGHT ~ 70 LBS 20\" 14\" 34\" MEASURING ROD 6\" 300# HOT TAP IP-152 (30\" TRAVEL) NOTE: IP-152 IS USED FOR 6\" HOT TAP WHEN SIZE ON SIZE ONLY NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-77",
      "name": "FOR 6\" HOT TAP WHEN",
      "type": "Hot Tap Stack-Up",
      "range": "6\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 77,
      "dimensions": [
        "47\"",
        "2\"",
        "20\"",
        "14\"",
        "34\"",
        "6\"",
        "30\""
      ],
      "weights": [
        "WEIGHT ~ 250 LBS",
        "WEIGHT ~ 70 LBS"
      ],
      "notes": [
        "NOTE: IP-152 IS USED",
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "47\" 2\" IP-152 TAPPING MACHINE WEIGHT ~ 250 LBS TAPPING ADAPTOR AND CUTTER ASSEMBLY WEIGHT ~ 70 LBS 20\" 14\" 34\" MEASURING ROD 6\" 600# HOT TAP IP-152 (30\" TRAVEL) NOTE: IP-152 IS USED FOR 6\" HOT TAP WHEN SIZE ON SIZE ONLY NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-78",
      "name": "IP-304 Hot Tap Machine Specifications",
      "type": "Hot Tap Stack-Up",
      "range": "IP-304",
      "use": "Machine specifications and operating limits. See the original sheet.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 78,
      "dimensions": [],
      "weights": [],
      "notes": [],
      "text": "IP-304 hot tap machine. Scanned specification sheet. Verify pressure, temperature and other operating limits on the original PDF page."
    },
    {
      "id": "hot-tap-stackups-pdf-79",
      "name": "3\" 150# HOT TAP IP-304",
      "type": "Hot Tap Stack-Up",
      "range": "3\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 79,
      "dimensions": [
        "9\"",
        "62\"",
        "15\"",
        "21\"",
        "16\"",
        "44\"",
        "3\""
      ],
      "weights": [
        "WEIGHT ~ 450 LBS",
        "WEIGHT ~ 50 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "9\" 62\" 15\" 21\" 16\" 44\" 3\" 150# HOT TAP IP-304 MEASURING ROD TAPPING MACHINE WEIGHT ~ 450 LBS HOUSING AND CUTTER WEIGHT ~ 50 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-80",
      "name": "3\" 300# HOT TAP IP-304",
      "type": "Hot Tap Stack-Up",
      "range": "3\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 80,
      "dimensions": [
        "63\"",
        "9\"",
        "15\"",
        "21\"",
        "16\"",
        "44\"",
        "3\""
      ],
      "weights": [
        "WEIGHT ~ 450 LBS",
        "WEIGHT ~ 70 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "63\" 9\" 15\" 21\" 16\" 44\" 3\" 300# HOT TAP IP-304 MEASURING ROD TAPPING MACHINE WEIGHT ~ 450 LBS HOUSING AND CUTTER WEIGHT ~ 70 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-81",
      "name": "3\" 600# HOT TAP IP-304",
      "type": "Hot Tap Stack-Up",
      "range": "3\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 81,
      "dimensions": [
        "62\"",
        "9\"",
        "15\"",
        "21\"",
        "16\"",
        "44\"",
        "3\""
      ],
      "weights": [
        "WEIGHT ~ 450 LBS",
        "WEIGHT ~ 70 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "62\" 9\" 15\" 21\" 16\" 44\" 3\" 600# HOT TAP IP-304 MEASURING ROD TAPPING MACHINE WEIGHT ~ 450 LBS HOUSING AND CUTTER WEIGHT ~ 70 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-82",
      "name": "4\" 150# HOT TAP IP-304",
      "type": "Hot Tap Stack-Up",
      "range": "4\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 82,
      "dimensions": [
        "9\"",
        "62\"",
        "15\"",
        "21\"",
        "16\"",
        "44\"",
        "4\""
      ],
      "weights": [
        "WEIGHT ~ 450 LBS",
        "WEIGHT ~ 60 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "9\" 62\" 15\" 21\" 16\" 44\" 4\" 150# HOT TAP IP-304 MEASURING ROD TAPPING MACHINE WEIGHT ~ 450 LBS HOUSING AND CUTTER WEIGHT ~ 60 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-83",
      "name": "4\" 300# HOT TAP IP-304",
      "type": "Hot Tap Stack-Up",
      "range": "4\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 83,
      "dimensions": [
        "62\"",
        "10\"",
        "15\"",
        "21\"",
        "16\"",
        "44\"",
        "4\""
      ],
      "weights": [
        "WEIGHT ~ 450 LBS",
        "WEIGHT ~ 80 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "62\" 10\" 15\" 21\" 16\" 44\" 4\" 300# HOT TAP IP-304 MEASURING ROD TAPPING MACHINE WEIGHT ~ 450 LBS HOUSING AND CUTTER WEIGHT ~ 80 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-84",
      "name": "4\" 600# HOT TAP IP-304",
      "type": "Hot Tap Stack-Up",
      "range": "4\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 84,
      "dimensions": [
        "62\"",
        "10\"",
        "15\"",
        "21\"",
        "16\"",
        "44\"",
        "4\""
      ],
      "weights": [
        "WEIGHT ~ 450 LBS",
        "WEIGHT ~ 100 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "62\" 10\" 15\" 21\" 16\" 44\" 4\" 600# HOT TAP IP-304 MEASURING ROD TAPPING MACHINE WEIGHT ~ 450 LBS HOUSING AND CUTTER WEIGHT ~ 100 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-85",
      "name": "6\" 150# HOT TAP IP-304",
      "type": "Hot Tap Stack-Up",
      "range": "6\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 85,
      "dimensions": [
        "62\"",
        "12\"",
        "15\"",
        "21\"",
        "16\"",
        "44\"",
        "6\""
      ],
      "weights": [
        "WEIGHT ~ 450 LBS",
        "WEIGHT ~ 60 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "62\" 12\" 15\" 21\" 16\" 44\" 6\" 150# HOT TAP IP-304 MEASURING ROD TAPPING MACHINE WEIGHT ~ 450 LBS HOUSING AND CUTTER WEIGHT ~ 60 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-86",
      "name": "6\" 300# HOT TAP IP-304",
      "type": "Hot Tap Stack-Up",
      "range": "6\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 86,
      "dimensions": [
        "63\"",
        "12\"",
        "15\"",
        "21\"",
        "16\"",
        "44\"",
        "6\""
      ],
      "weights": [
        "WEIGHT ~ 450 LBS",
        "WEIGHT ~ 105 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "63\" 12\" 15\" 21\" 16\" 44\" 6\" 300# HOT TAP IP-304 MEASURING ROD TAPPING MACHINE WEIGHT ~ 450 LBS HOUSING AND CUTTER WEIGHT ~ 105 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-87",
      "name": "6\" 600# HOT TAP IP-304",
      "type": "Hot Tap Stack-Up",
      "range": "6\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 87,
      "dimensions": [
        "62\"",
        "12\"",
        "15\"",
        "21\"",
        "16\"",
        "44\"",
        "6\""
      ],
      "weights": [
        "WEIGHT ~ 450 LBS",
        "WEIGHT ~ 110 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "62\" 12\" 15\" 21\" 16\" 44\" 6\" 600# HOT TAP IP-304 MEASURING ROD TAPPING MACHINE WEIGHT ~ 450 LBS HOUSING AND CUTTER WEIGHT ~ 110 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-88",
      "name": "8\" 150# HOT TAP IP-304",
      "type": "Hot Tap Stack-Up",
      "range": "8\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 88,
      "dimensions": [
        "62\"",
        "13\"",
        "15\"",
        "21\"",
        "16\"",
        "44\"",
        "8\""
      ],
      "weights": [
        "WEIGHT ~ 450 LBS",
        "WEIGHT ~ 115 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "62\" 13\" 15\" 21\" 16\" 44\" 8\" 150# HOT TAP IP-304 MEASURING ROD TAPPING MACHINE WEIGHT ~ 450 LBS HOUSING AND CUTTER WEIGHT ~ 115 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-89",
      "name": "8\" 300# HOT TAP IP-304",
      "type": "Hot Tap Stack-Up",
      "range": "8\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 89,
      "dimensions": [
        "62\"",
        "13\"",
        "15\"",
        "21\"",
        "16\"",
        "44\"",
        "8\""
      ],
      "weights": [
        "WEIGHT ~ 450 LBS",
        "WEIGHT ~ 235 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "62\" 13\" 15\" 21\" 16\" 44\" 8\" 300# HOT TAP IP-304 MEASURING ROD TAPPING MACHINE WEIGHT ~ 450 LBS HOUSING AND CUTTER WEIGHT ~ 235 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-90",
      "name": "8\" 600# HOT TAP IP-304",
      "type": "Hot Tap Stack-Up",
      "range": "8\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 90,
      "dimensions": [
        "62\"",
        "13\"",
        "15\"",
        "21\"",
        "16\"",
        "44\"",
        "8\""
      ],
      "weights": [
        "WEIGHT ~ 450 LBS",
        "WEIGHT ~ 185 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "62\" 13\" 15\" 21\" 16\" 44\" 8\" 600# HOT TAP IP-304 MEASURING ROD TAPPING MACHINE WEIGHT ~ 450 LBS HOUSING AND CUTTER WEIGHT ~ 185 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-91",
      "name": "10\" 150# HOT TAP IP-304",
      "type": "Hot Tap Stack-Up",
      "range": "10\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 91,
      "dimensions": [
        "62\"",
        "15\"",
        "21\"",
        "16\"",
        "44\"",
        "10\""
      ],
      "weights": [
        "WEIGHT ~ 450 LBS",
        "WEIGHT ~ 155 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "62\" 15\" 15\" 21\" 16\" 44\" 10\" 150# HOT TAP IP-304 MEASURING ROD TAPPING MACHINE WEIGHT ~ 450 LBS HOUSING AND CUTTER WEIGHT ~ 155 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-92",
      "name": "10\" 300# HOT TAP IP-304",
      "type": "Hot Tap Stack-Up",
      "range": "10\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 92,
      "dimensions": [
        "62\"",
        "15\"",
        "21\"",
        "16\"",
        "44\"",
        "10\""
      ],
      "weights": [
        "WEIGHT ~ 450 LBS",
        "WEIGHT ~ 190 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "62\" 15\" 15\" 21\" 16\" 44\" 10\" 300# HOT TAP IP-304 MEASURING ROD TAPPING MACHINE WEIGHT ~ 450 LBS HOUSING AND CUTTER WEIGHT ~ 190 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-93",
      "name": "10\" 600# HOT TAP IP-304",
      "type": "Hot Tap Stack-Up",
      "range": "10\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 93,
      "dimensions": [
        "63\"",
        "3\"",
        "15\"",
        "21\"",
        "16\"",
        "44\"",
        "10\""
      ],
      "weights": [
        "WEIGHT ~ 450 LBS",
        "WEIGHT ~ 310 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "63\" 3\" 15\" 21\" 16\" 44\" 10\" 600# HOT TAP IP-304 MEASURING ROD TAPPING MACHINE WEIGHT ~ 450 LBS HOUSING AND CUTTER WEIGHT ~ 310 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-94",
      "name": "12\" 150# HOT TAP IP-304",
      "type": "Hot Tap Stack-Up",
      "range": "12\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 94,
      "dimensions": [
        "62\"",
        "16\"",
        "15\"",
        "21\"",
        "44\"",
        "12\""
      ],
      "weights": [
        "WEIGHT ~ 450 LBS",
        "WEIGHT ~ 220 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "62\" 16\" 15\" 21\" 16\" 44\" 12\" 150# HOT TAP IP-304 MEASURING ROD TAPPING MACHINE WEIGHT ~ 450 LBS HOUSING AND CUTTER WEIGHT ~ 220 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-95",
      "name": "12\" 300# HOT TAP IP-304",
      "type": "Hot Tap Stack-Up",
      "range": "12\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 95,
      "dimensions": [
        "62\"",
        "16\"",
        "15\"",
        "21\"",
        "44\"",
        "12\""
      ],
      "weights": [
        "WEIGHT ~ 450 LBS",
        "WEIGHT ~ 260 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "62\" 16\" 15\" 21\" 16\" 44\" 12\" 300# HOT TAP IP-304 MEASURING ROD TAPPING MACHINE WEIGHT ~ 450 LBS HOUSING AND CUTTER WEIGHT ~ 260 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-96",
      "name": "12\" 600# HOT TAP IP-304",
      "type": "Hot Tap Stack-Up",
      "range": "12\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 96,
      "dimensions": [
        "15\"",
        "21\"",
        "16\"",
        "44\"",
        "12\""
      ],
      "weights": [
        "WEIGHT ~ 450 LBS",
        "WEIGHT ~ 320 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "62.48 2.87 15\" 21\" 16\" 44\" 12\" 600# HOT TAP IP-304 MEASURING ROD TAPPING MACHINE WEIGHT ~ 450 LBS HOUSING AND CUTTER WEIGHT ~ 320 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-97",
      "name": "IP-406 Hot Tap Machine Specifications",
      "type": "Hot Tap Stack-Up",
      "range": "IP-406",
      "use": "Machine specifications and operating limits. See the original sheet.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 97,
      "dimensions": [],
      "weights": [],
      "notes": [],
      "text": "IP-406 hot tap machine. Scanned specification sheet. Verify pressure, temperature and other operating limits on the original PDF page."
    },
    {
      "id": "hot-tap-stackups-pdf-98",
      "name": "3\" 150# HOT TAP IP-406",
      "type": "Hot Tap Stack-Up",
      "range": "3\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 98,
      "dimensions": [
        "9\"",
        "86\"",
        "15\"",
        "21\"",
        "16\"",
        "68\"",
        "3\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 50 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "9\" 86\" 15\" 21\" 16\" 68\" 3\" 150# HOT TAP IP-406 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 50 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-99",
      "name": "3\" 300# HOT TAP IP-406",
      "type": "Hot Tap Stack-Up",
      "range": "3\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 99,
      "dimensions": [
        "86\"",
        "9\"",
        "15\"",
        "21\"",
        "16\"",
        "68\"",
        "3\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 70 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "86\" 9\" 15\" 21\" 16\" 68\" 3\" 300# HOT TAP IP-406 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 70 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-100",
      "name": "3\" 600# HOT TAP IP-406",
      "type": "Hot Tap Stack-Up",
      "range": "3\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 100,
      "dimensions": [
        "86\"",
        "9\"",
        "15\"",
        "21\"",
        "16\"",
        "68\"",
        "3\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 70 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "86\" 9\" 15\" 21\" 16\" 68\" 3\" 600# HOT TAP IP-406 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 70 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-101",
      "name": "4\" 150# HOT TAP IP-406",
      "type": "Hot Tap Stack-Up",
      "range": "4\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 101,
      "dimensions": [
        "9\"",
        "86\"",
        "15\"",
        "21\"",
        "16\"",
        "68\"",
        "4\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 60 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "9\" 86\" 15\" 21\" 16\" 68\" 4\" 150# HOT TAP IP-406 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 60 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-102",
      "name": "4\" 300# HOT TAP IP-406",
      "type": "Hot Tap Stack-Up",
      "range": "4\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 102,
      "dimensions": [
        "86\"",
        "10\"",
        "15\"",
        "21\"",
        "16\"",
        "68\"",
        "4\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 80 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "86\" 10\" 15\" 21\" 16\" 68\" 4\" 300# HOT TAP IP-406 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 80 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-103",
      "name": "4\" 600# HOT TAP IP-406",
      "type": "Hot Tap Stack-Up",
      "range": "4\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 103,
      "dimensions": [
        "86\"",
        "10\"",
        "15\"",
        "21\"",
        "16\"",
        "68\"",
        "4\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 100 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "86\" 10\" 15\" 21\" 16\" 68\" 4\" 600# HOT TAP IP-406 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 100 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-104",
      "name": "6\" 150# HOT TAP IP-406",
      "type": "Hot Tap Stack-Up",
      "range": "6\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 104,
      "dimensions": [
        "86\"",
        "12\"",
        "15\"",
        "21\"",
        "16\"",
        "68\"",
        "6\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 60 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "86\" 12\" 15\" 21\" 16\" 68\" 6\" 150# HOT TAP IP-406 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 60 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-105",
      "name": "6\" 300# HOT TAP IP-406",
      "type": "Hot Tap Stack-Up",
      "range": "6\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 105,
      "dimensions": [
        "86\"",
        "12\"",
        "15\"",
        "21\"",
        "16\"",
        "68\"",
        "6\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 105 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "86\" 12\" 15\" 21\" 16\" 68\" 6\" 300# HOT TAP IP-406 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 105 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-106",
      "name": "6\" 600# HOT TAP IP-406",
      "type": "Hot Tap Stack-Up",
      "range": "6\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 106,
      "dimensions": [
        "86\"",
        "12\"",
        "15\"",
        "21\"",
        "16\"",
        "68\"",
        "6\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 110 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "86\" 12\" 15\" 21\" 16\" 68\" 6\" 600# HOT TAP IP-406 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 110 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-107",
      "name": "8\" 150# HOT TAP IP-406",
      "type": "Hot Tap Stack-Up",
      "range": "8\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 107,
      "dimensions": [
        "86\"",
        "13\"",
        "15\"",
        "21\"",
        "16\"",
        "68\"",
        "8\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 115 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "86\" 13\" 15\" 21\" 16\" 68\" 8\" 150# HOT TAP IP-406 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 115 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-108",
      "name": "8\" 300# HOT TAP IP-406",
      "type": "Hot Tap Stack-Up",
      "range": "8\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 108,
      "dimensions": [
        "86\"",
        "13\"",
        "15\"",
        "21\"",
        "16\"",
        "68\"",
        "8\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 235 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "86\" 13\" 15\" 21\" 16\" 68\" 8\" 300# HOT TAP IP-406 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 235 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-109",
      "name": "8\" 600# HOT TAP IP-406",
      "type": "Hot Tap Stack-Up",
      "range": "8\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 109,
      "dimensions": [
        "86\"",
        "13\"",
        "15\"",
        "21\"",
        "16\"",
        "68\"",
        "8\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 185 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "86\" 13\" 15\" 21\" 16\" 68\" 8\" 600# HOT TAP IP-406 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 185 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-110",
      "name": "10\" 150# HOT TAP IP-406",
      "type": "Hot Tap Stack-Up",
      "range": "10\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 110,
      "dimensions": [
        "86\"",
        "15\"",
        "21\"",
        "16\"",
        "68\"",
        "10\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 155 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "86\" 15\" 15\" 21\" 16\" 68\" 10\" 150# HOT TAP IP-406 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 155 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-111",
      "name": "10\" 300# HOT TAP IP-406",
      "type": "Hot Tap Stack-Up",
      "range": "10\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 111,
      "dimensions": [
        "86\"",
        "15\"",
        "21\"",
        "16\"",
        "68\"",
        "10\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 190 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "86\" 15\" 15\" 21\" 16\" 68\" 10\" 300# HOT TAP IP-406 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 190 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-112",
      "name": "10\" 600# HOT TAP IP-406",
      "type": "Hot Tap Stack-Up",
      "range": "10\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 112,
      "dimensions": [
        "86\"",
        "15\"",
        "21\"",
        "16\"",
        "68\"",
        "10\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 330 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "86\" 15\" 15\" 21\" 16\" 68\" 10\" 600# HOT TAP IP-406 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 330 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-113",
      "name": "12\" 150# HOT TAP IP-406",
      "type": "Hot Tap Stack-Up",
      "range": "12\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 113,
      "dimensions": [
        "86\"",
        "16\"",
        "15\"",
        "21\"",
        "68\"",
        "12\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 220 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "86\" 16\" 15\" 21\" 16\" 68\" 12\" 150# HOT TAP IP-406 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 220 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-114",
      "name": "12\" 300# HOT TAP IP-406",
      "type": "Hot Tap Stack-Up",
      "range": "12\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 114,
      "dimensions": [
        "86\"",
        "16\"",
        "15\"",
        "21\"",
        "68\"",
        "12\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 260 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "86\" 16\" 15\" 21\" 16\" 68\" 12\" 300# HOT TAP IP-406 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 260 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-115",
      "name": "12\" 600# HOT TAP IP-406",
      "type": "Hot Tap Stack-Up",
      "range": "12\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 115,
      "dimensions": [
        "86\"",
        "16\"",
        "15\"",
        "21\"",
        "68\"",
        "12\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 320 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "86\" 16\" 15\" 21\" 16\" 68\" 12\" 600# HOT TAP IP-406 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 320 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-116",
      "name": "14\" 150# HOT TAP IP-406",
      "type": "Hot Tap Stack-Up",
      "range": "14\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 116,
      "dimensions": [
        "86\"",
        "16\"",
        "15\"",
        "21\"",
        "68\"",
        "14\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 245 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "86\" 16\" 15\" 21\" 16\" 68\" 14\" 150# HOT TAP IP-406 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 245 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-117",
      "name": "14\" 300# HOT TAP IP-406",
      "type": "Hot Tap Stack-Up",
      "range": "14\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 117,
      "dimensions": [
        "17\"",
        "86\"",
        "15\"",
        "21\"",
        "16\"",
        "68\"",
        "14\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 280 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "17\" 86\" 15\" 21\" 16\" 68\" 14\" 300# HOT TAP IP-406 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 280 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-118",
      "name": "14\" 600# HOT TAP IP-406",
      "type": "Hot Tap Stack-Up",
      "range": "14\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 118,
      "dimensions": [
        "17\"",
        "86\"",
        "15\"",
        "21\"",
        "16\"",
        "68\"",
        "14\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 415 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "17\" 86\" 15\" 21\" 16\" 68\" 14\" 600# HOT TAP IP-406 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 415 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-119",
      "name": "IP-508 Hot Tap Machine Specifications",
      "type": "Hot Tap Stack-Up",
      "range": "IP-508",
      "use": "Machine specifications and operating limits. See the original sheet.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 119,
      "dimensions": [],
      "weights": [],
      "notes": [],
      "text": "IP-508 hot tap machine. Scanned specification sheet. Verify pressure, temperature and other operating limits on the original PDF page."
    },
    {
      "id": "hot-tap-stackups-pdf-120",
      "name": "3\" 150# HOT TAP IP-508",
      "type": "Hot Tap Stack-Up",
      "range": "3\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 120,
      "dimensions": [
        "9\"",
        "86\"",
        "15\"",
        "26\"",
        "13\"",
        "68\"",
        "3\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 50 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "9\" 86\" 15\" 26\" 13\" 68\" 3\" 150# HOT TAP IP-508 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 50 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-121",
      "name": "3\" 300# HOT TAP IP-508",
      "type": "Hot Tap Stack-Up",
      "range": "3\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 121,
      "dimensions": [
        "86\"",
        "9\"",
        "15\"",
        "26\"",
        "13\"",
        "68\"",
        "3\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 70 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "86\" 9\" 15\" 26\" 13\" 68\" 3\" 300# HOT TAP IP-508 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 70 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-122",
      "name": "3\" 600# HOT TAP IP-508",
      "type": "Hot Tap Stack-Up",
      "range": "3\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 122,
      "dimensions": [
        "86\"",
        "9\"",
        "15\"",
        "26\"",
        "13\"",
        "68\"",
        "3\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 70 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "86\" 9\" 15\" 26\" 13\" 68\" 3\" 600# HOT TAP IP-508 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 70 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-123",
      "name": "4\" 150# HOT TAP IP-508",
      "type": "Hot Tap Stack-Up",
      "range": "4\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 123,
      "dimensions": [
        "9\"",
        "86\"",
        "15\"",
        "26\"",
        "13\"",
        "68\"",
        "4\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 60 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "9\" 86\" 15\" 26\" 13\" 68\" 4\" 150# HOT TAP IP-508 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 60 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-124",
      "name": "4\" 300# HOT TAP IP-508",
      "type": "Hot Tap Stack-Up",
      "range": "4\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 124,
      "dimensions": [
        "86\"",
        "10\"",
        "15\"",
        "26\"",
        "13\"",
        "68\"",
        "4\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 80 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "86\" 10\" 15\" 26\" 13\" 68\" 4\" 300# HOT TAP IP-508 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 80 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-125",
      "name": "4\" 600# HOT TAP IP-508",
      "type": "Hot Tap Stack-Up",
      "range": "4\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 125,
      "dimensions": [
        "86\"",
        "10\"",
        "15\"",
        "26\"",
        "13\"",
        "68\"",
        "4\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 100 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "86\" 10\" 15\" 26\" 13\" 68\" 4\" 600# HOT TAP IP-508 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 100 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-126",
      "name": "6\" 150# HOT TAP IP-508",
      "type": "Hot Tap Stack-Up",
      "range": "6\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 126,
      "dimensions": [
        "86\"",
        "12\"",
        "15\"",
        "26\"",
        "13\"",
        "68\"",
        "6\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 60 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "86\" 12\" 15\" 26\" 13\" 68\" 6\" 150# HOT TAP IP-508 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 60 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-127",
      "name": "6\" 300# HOT TAP IP-508",
      "type": "Hot Tap Stack-Up",
      "range": "6\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 127,
      "dimensions": [
        "86\"",
        "12\"",
        "15\"",
        "26\"",
        "13\"",
        "68\"",
        "6\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 105 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "86\" 12\" 15\" 26\" 13\" 68\" 6\" 300# HOT TAP IP-508 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 105 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-128",
      "name": "6\" 600# HOT TAP IP-508",
      "type": "Hot Tap Stack-Up",
      "range": "6\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 128,
      "dimensions": [
        "86\"",
        "12\"",
        "15\"",
        "26\"",
        "13\"",
        "68\"",
        "6\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 110 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "86\" 12\" 15\" 26\" 13\" 68\" 6\" 600# HOT TAP IP-508 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 110 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-129",
      "name": "8\" 150# HOT TAP IP-508",
      "type": "Hot Tap Stack-Up",
      "range": "8\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 129,
      "dimensions": [
        "86\"",
        "13\"",
        "15\"",
        "26\"",
        "68\"",
        "8\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 115 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "86\" 13\" 15\" 26\" 13\" 68\" 8\" 150# HOT TAP IP-508 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 115 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-130",
      "name": "8\" 300# HOT TAP IP-508",
      "type": "Hot Tap Stack-Up",
      "range": "8\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 130,
      "dimensions": [
        "86\"",
        "13\"",
        "15\"",
        "26\"",
        "68\"",
        "8\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 235 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "86\" 13\" 15\" 26\" 13\" 68\" 8\" 300# HOT TAP IP-508 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 235 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-131",
      "name": "8\" 600# HOT TAP IP-508",
      "type": "Hot Tap Stack-Up",
      "range": "8\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 131,
      "dimensions": [
        "86\"",
        "13\"",
        "15\"",
        "26\"",
        "68\"",
        "8\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 185 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "86\" 13\" 15\" 26\" 13\" 68\" 8\" 600# HOT TAP IP-508 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 185 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-132",
      "name": "10\" 150# HOT TAP IP-508",
      "type": "Hot Tap Stack-Up",
      "range": "10\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 132,
      "dimensions": [
        "86\"",
        "15\"",
        "26\"",
        "13\"",
        "68\"",
        "10\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 155 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "86\" 15\" 15\" 26\" 13\" 68\" 10\" 150# HOT TAP IP-508 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 155 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-133",
      "name": "10\" 300# HOT TAP IP-508",
      "type": "Hot Tap Stack-Up",
      "range": "10\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 133,
      "dimensions": [
        "86\"",
        "15\"",
        "26\"",
        "13\"",
        "68\"",
        "10\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 190 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "86\" 15\" 15\" 26\" 13\" 68\" 10\" 300# HOT TAP IP-508 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 190 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-134",
      "name": "10\" 600# HOT TAP IP-508",
      "type": "Hot Tap Stack-Up",
      "range": "10\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 134,
      "dimensions": [
        "86\"",
        "15\"",
        "26\"",
        "13\"",
        "68\"",
        "10\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 330 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "86\" 15\" 15\" 26\" 13\" 68\" 10\" 600# HOT TAP IP-508 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 330 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-135",
      "name": "12\" 150# HOT TAP IP-508",
      "type": "Hot Tap Stack-Up",
      "range": "12\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 135,
      "dimensions": [
        "86\"",
        "16\"",
        "15\"",
        "26\"",
        "13\"",
        "68\"",
        "12\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 220 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "86\" 16\" 15\" 26\" 13\" 68\" 12\" 150# HOT TAP IP-508 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 220 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-136",
      "name": "12\" 300# HOT TAP IP-508",
      "type": "Hot Tap Stack-Up",
      "range": "12\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 136,
      "dimensions": [
        "86\"",
        "16\"",
        "15\"",
        "26\"",
        "13\"",
        "68\"",
        "12\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 260 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "86\" 16\" 15\" 26\" 13\" 68\" 12\" 300# HOT TAP IP-508 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 260 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-137",
      "name": "12\" 600# HOT TAP IP-508",
      "type": "Hot Tap Stack-Up",
      "range": "12\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 137,
      "dimensions": [
        "86\"",
        "16\"",
        "15\"",
        "26\"",
        "13\"",
        "68\"",
        "12\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 320 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "86\" 16\" 15\" 26\" 13\" 68\" 12\" 600# HOT TAP IP-508 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 320 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-138",
      "name": "14\" 150# HOT TAP IP-508",
      "type": "Hot Tap Stack-Up",
      "range": "14\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 138,
      "dimensions": [
        "86\"",
        "16\"",
        "15\"",
        "26\"",
        "13\"",
        "68\"",
        "14\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 245 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "86\" 16\" 15\" 26\" 13\" 68\" 14\" 150# HOT TAP IP-508 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 245 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-139",
      "name": "14\" 300# HOT TAP IP-508",
      "type": "Hot Tap Stack-Up",
      "range": "14\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 139,
      "dimensions": [
        "17\"",
        "86\"",
        "15\"",
        "26\"",
        "13\"",
        "68\"",
        "14\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 280 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "17\" 86\" 15\" 26\" 13\" 68\" 14\" 300# HOT TAP IP-508 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 280 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-140",
      "name": "14\" 600# HOT TAP IP-508",
      "type": "Hot Tap Stack-Up",
      "range": "14\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 140,
      "dimensions": [
        "17\"",
        "86\"",
        "15\"",
        "26\"",
        "13\"",
        "68\"",
        "14\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 415 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "17\" 86\" 15\" 26\" 13\" 68\" 14\" 600# HOT TAP IP-508 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 415 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-141",
      "name": "16\" 150# HOT TAP IP-508",
      "type": "Hot Tap Stack-Up",
      "range": "16\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 141,
      "dimensions": [
        "86\"",
        "17\"",
        "15\"",
        "26\"",
        "13\"",
        "68\"",
        "16\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 245 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "86\" 17\" 15\" 26\" 13\" 68\" 16\" 150# HOT TAP IP-508 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 245 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-142",
      "name": "16\" 300# HOT TAP IP-508",
      "type": "Hot Tap Stack-Up",
      "range": "16\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 142,
      "dimensions": [
        "86\"",
        "17\"",
        "15\"",
        "26\"",
        "13\"",
        "68\"",
        "16\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 430 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "86\" 17\" 15\" 26\" 13\" 68\" 16\" 300# HOT TAP IP-508 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 430 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-143",
      "name": "16\" 600# HOT TAP IP-508",
      "type": "Hot Tap Stack-Up",
      "range": "16\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 143,
      "dimensions": [
        "86\"",
        "18\"",
        "15\"",
        "26\"",
        "13\"",
        "68\"",
        "16\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 665 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "86\" 18\" 15\" 26\" 13\" 68\" 16\" 600# HOT TAP IP-508 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 665 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-144",
      "name": "18\" 150# HOT TAP IP-508",
      "type": "Hot Tap Stack-Up",
      "range": "18\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 144,
      "dimensions": [
        "86\"",
        "20\"",
        "15\"",
        "26\"",
        "13\"",
        "68\"",
        "18\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 400 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "86\" 20\" 15\" 26\" 13\" 68\" 18\" 150# HOT TAP IP-508 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 400 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-145",
      "name": "18\" 300# HOT TAP IP-508",
      "type": "Hot Tap Stack-Up",
      "range": "18\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 145,
      "dimensions": [
        "86\"",
        "20\"",
        "15\"",
        "26\"",
        "13\"",
        "68\"",
        "18\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 400 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "86\" 20\" 15\" 26\" 13\" 68\" 18\" 300# HOT TAP IP-508 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 400 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-146",
      "name": "18\" 600# HOT TAP IP-508",
      "type": "Hot Tap Stack-Up",
      "range": "18\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 146,
      "dimensions": [
        "86\"",
        "21\"",
        "15\"",
        "26\"",
        "13\"",
        "68\"",
        "18\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 650 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "86\" 21\" 15\" 26\" 13\" 68\" 18\" 600# HOT TAP IP-508 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 650 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-147",
      "name": "20\" 150# HOT TAP IP-508",
      "type": "Hot Tap Stack-Up",
      "range": "20\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 147,
      "dimensions": [
        "86\"",
        "15\"",
        "26\"",
        "13\"",
        "68\"",
        "20\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 528 LBSSIZE ON SIZE HOT TAPS ONLY"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "86\" 20.63 15\" 26\" 13\" 68\" 20\" 150# HOT TAP IP-508 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 528 LBSSIZE ON SIZE HOT TAPS ONLY NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-148",
      "name": "20\" 300# HOT TAP IP-508",
      "type": "Hot Tap Stack-Up",
      "range": "20\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 148,
      "dimensions": [
        "86\"",
        "11\"",
        "15\"",
        "26\"",
        "13\"",
        "68\"",
        "20\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 623 LBSSIZE ON SIZE HOT TAPS ONLY"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "86\" 11\" 15\" 26\" 13\" 68\" 20\" 300# HOT TAP IP-508 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 623 LBSSIZE ON SIZE HOT TAPS ONLY NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-149",
      "name": "20\" 600# HOT TAP IP-508",
      "type": "Hot Tap Stack-Up",
      "range": "20\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 149,
      "dimensions": [
        "86\"",
        "4\"",
        "15\"",
        "26\"",
        "13\"",
        "68\"",
        "20\""
      ],
      "weights": [
        "WEIGHT ~ 550 LBS",
        "WEIGHT ~ 900 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "86\" 4\" 15\" 26\" 13\" 68\" 20\" 600# HOT TAP IP-508 MEASURING ROD TAPPING MACHINE WEIGHT ~ 550 LBS HOUSING AND CUTTER WEIGHT ~ 900 LBS SIZE ON SIZE HOT TAPS ONLY NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-150",
      "name": "M-120 Hot Tap Machine Specifications",
      "type": "Hot Tap Stack-Up",
      "range": "M-120",
      "use": "Machine specifications and operating limits. See the original sheet.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 150,
      "dimensions": [],
      "weights": [],
      "notes": [],
      "text": "M-120 hot tap machine. Scanned specification sheet. Verify pressure, temperature and other operating limits on the original PDF page."
    },
    {
      "id": "hot-tap-stackups-pdf-151",
      "name": "8\" 150# HOT TAP M-120 TYPE TAPPING MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "8\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 151,
      "dimensions": [
        "15\"",
        "162\"",
        "29\"",
        "33\"",
        "5\"",
        "130\"",
        "34\"",
        "30\"",
        "8\""
      ],
      "weights": [
        "WEIGHT ~ 3000 LBS",
        "WEIGHT ~ 115 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "15\" 162\" 29\" 33\" 5\" 130\" 34\" 30\" 8\" 150# HOT TAP M-120 TYPE TAPPING MACHINE MEASURING ROD TAPPING MACHINE WEIGHT ~ 3000 LBS HOUSING AND CUTTER WEIGHT ~ 115 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-152",
      "name": "8\" 300# HOT TAP M-120 TYPE TAPPING MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "8\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 152,
      "dimensions": [
        "162\"",
        "15\"",
        "29\"",
        "33\"",
        "5\"",
        "130\"",
        "34\"",
        "30\"",
        "8\""
      ],
      "weights": [
        "WEIGHT ~ 3000 LBS",
        "WEIGHT ~ 170 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "162\" 15\" 29\" 33\" 5\" 130\" 34\" 30\" 8\" 300# HOT TAP M-120 TYPE TAPPING MACHINE MEASURING ROD TAPPING MACHINE WEIGHT ~ 3000 LBS HOUSING AND CUTTER WEIGHT ~ 170 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-153",
      "name": "8\" 600# HOT TAP M-120 TYPE TAPPING MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "8\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 153,
      "dimensions": [
        "162\"",
        "15\"",
        "29\"",
        "33\"",
        "5\"",
        "130\"",
        "34\"",
        "30\"",
        "8\""
      ],
      "weights": [
        "WEIGHT ~ 3000 LBS",
        "WEIGHT ~ 190 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "162\" 15\" 29\" 33\" 5\" 130\" 34\" 30\" 8\" 600# HOT TAP M-120 TYPE TAPPING MACHINE MEASURING ROD TAPPING MACHINE WEIGHT ~ 3000 LBS HOUSING AND CUTTER WEIGHT ~ 190 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-154",
      "name": "10\" 150# HOT TAP M-120 TYPE TAPPING MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "10\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 154,
      "dimensions": [
        "162\"",
        "16\"",
        "29\"",
        "33\"",
        "5\"",
        "130\"",
        "34\"",
        "30\"",
        "10\""
      ],
      "weights": [
        "WEIGHT ~ 3000 LBS",
        "WEIGHT ~ 155 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "162\" 16\" 29\" 33\" 5\" 130\" 34\" 30\" 10\" 150# HOT TAP M-120 TYPE TAPPING MACHINE MEASURING ROD TAPPING MACHINE WEIGHT ~ 3000 LBS HOUSING AND CUTTER WEIGHT ~ 155 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-155",
      "name": "10\" 300# HOT TAP M-120 TYPE TAPPING MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "10\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 155,
      "dimensions": [
        "162\"",
        "16\"",
        "29\"",
        "33\"",
        "5\"",
        "130\"",
        "34\"",
        "30\"",
        "10\""
      ],
      "weights": [
        "WEIGHT ~ 3000 LBS",
        "WEIGHT ~ 190 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "162\" 16\" 29\" 33\" 5\" 130\" 34\" 30\" 10\" 300# HOT TAP M-120 TYPE TAPPING MACHINE MEASURING ROD TAPPING MACHINE WEIGHT ~ 3000 LBS HOUSING AND CUTTER WEIGHT ~ 190 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-156",
      "name": "10\" 600# HOT TAP M-120 TYPE TAPPING MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "10\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 156,
      "dimensions": [
        "162\"",
        "17\"",
        "29\"",
        "33\"",
        "5\"",
        "130\"",
        "34\"",
        "30\"",
        "10\""
      ],
      "weights": [
        "WEIGHT ~ 3000 LBS",
        "WEIGHT ~ 200 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "162\" 17\" 29\" 33\" 5\" 130\" 34\" 30\" 10\" 600# HOT TAP M-120 TYPE TAPPING MACHINE MEASURING ROD TAPPING MACHINE WEIGHT ~ 3000 LBS HOUSING AND CUTTER WEIGHT ~ 200 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-157",
      "name": "12\" 150# HOT TAP M-120 TYPE TAPPING MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "12\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 157,
      "dimensions": [
        "162\"",
        "17\"",
        "29\"",
        "33\"",
        "5\"",
        "130\"",
        "34\"",
        "30\"",
        "12\""
      ],
      "weights": [
        "WEIGHT ~ 3000 LBS",
        "WEIGHT ~ 220 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "162\" 17\" 29\" 33\" 5\" 130\" 34\" 30\" 12\" 150# HOT TAP M-120 TYPE TAPPING MACHINE MEASURING ROD TAPPING MACHINE WEIGHT ~ 3000 LBS HOUSING AND CUTTER WEIGHT ~ 220 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-158",
      "name": "12\" 300# HOT TAP M-120 TYPE TAPPING MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "12\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 158,
      "dimensions": [
        "162\"",
        "17\"",
        "29\"",
        "33\"",
        "5\"",
        "130\"",
        "34\"",
        "30\"",
        "12\""
      ],
      "weights": [
        "WEIGHT ~ 3000 LBS",
        "WEIGHT ~ 260 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "162\" 17\" 29\" 33\" 5\" 130\" 34\" 30\" 12\" 300# HOT TAP M-120 TYPE TAPPING MACHINE MEASURING ROD TAPPING MACHINE WEIGHT ~ 3000 LBS HOUSING AND CUTTER WEIGHT ~ 260 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-159",
      "name": "12\" 600# HOT TAP M-120 TYPE TAPPING MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "12\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 159,
      "dimensions": [
        "162\"",
        "18\"",
        "29\"",
        "33\"",
        "5\"",
        "130\"",
        "34\"",
        "30\"",
        "12\""
      ],
      "weights": [
        "WEIGHT ~ 3000 LBS",
        "WEIGHT ~ 320 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "162\" 18\" 29\" 33\" 5\" 130\" 34\" 30\" 12\" 600# HOT TAP M-120 TYPE TAPPING MACHINE MEASURING ROD TAPPING MACHINE WEIGHT ~ 3000 LBS HOUSING AND CUTTER WEIGHT ~ 320 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-160",
      "name": "14\" 150# HOT TAP M-120 TYPE TAPPING MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "14\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 160,
      "dimensions": [
        "162\"",
        "18\"",
        "29\"",
        "33\"",
        "5\"",
        "130\"",
        "34\"",
        "30\"",
        "14\""
      ],
      "weights": [
        "WEIGHT ~ 3000 LBS",
        "WEIGHT ~ 305 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "162\" 18\" 29\" 33\" 5\" 130\" 34\" 30\" 14\" 150# HOT TAP M-120 TYPE TAPPING MACHINE MEASURING ROD TAPPING MACHINE WEIGHT ~ 3000 LBS HOUSING AND CUTTER WEIGHT ~ 305 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-161",
      "name": "14\" 300# HOT TAP M-120 TYPE TAPPING MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "14\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 161,
      "dimensions": [
        "162\"",
        "18\"",
        "29\"",
        "33\"",
        "5\"",
        "130\"",
        "34\"",
        "30\"",
        "14\""
      ],
      "weights": [
        "WEIGHT ~ 3000 LBS",
        "WEIGHT ~ 422 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "162\" 18\" 29\" 33\" 5\" 130\" 34\" 30\" 14\" 300# HOT TAP M-120 TYPE TAPPING MACHINE MEASURING ROD TAPPING MACHINE WEIGHT ~ 3000 LBS HOUSING AND CUTTER WEIGHT ~ 422 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-162",
      "name": "14\" 600# HOT TAP M-120 TYPE TAPPING MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "14\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 162,
      "dimensions": [
        "162\"",
        "19\"",
        "29\"",
        "33\"",
        "5\"",
        "130\"",
        "34\"",
        "30\"",
        "14\""
      ],
      "weights": [
        "WEIGHT ~ 3000 LBS",
        "WEIGHT ~ 457 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "162\" 19\" 29\" 33\" 5\" 130\" 34\" 30\" 14\" 600# HOT TAP M-120 TYPE TAPPING MACHINE MEASURING ROD TAPPING MACHINE WEIGHT ~ 3000 LBS HOUSING AND CUTTER WEIGHT ~ 457 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-163",
      "name": "16\" 150# HOT TAP M-120 TYPE TAPPING MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "16\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 163,
      "dimensions": [
        "162\"",
        "19\"",
        "29\"",
        "33\"",
        "5\"",
        "130\"",
        "34\"",
        "30\"",
        "16\""
      ],
      "weights": [
        "WEIGHT ~ 3000 LBS",
        "WEIGHT ~ 360 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "162\" 19\" 29\" 33\" 5\" 130\" 34\" 30\" 16\" 150# HOT TAP M-120 TYPE TAPPING MACHINE MEASURING ROD TAPPING MACHINE WEIGHT ~ 3000 LBS HOUSING AND CUTTER WEIGHT ~ 360 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-164",
      "name": "16\" 300# HOT TAP M-120 TYPE TAPPING MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "16\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 164,
      "dimensions": [
        "162\"",
        "19\"",
        "29\"",
        "33\"",
        "5\"",
        "130\"",
        "34\"",
        "30\"",
        "16\""
      ],
      "weights": [
        "WEIGHT ~ 3000 LBS",
        "WEIGHT ~ 395 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "162\" 19\" 29\" 33\" 5\" 130\" 34\" 30\" 16\" 300# HOT TAP M-120 TYPE TAPPING MACHINE MEASURING ROD TAPPING MACHINE WEIGHT ~ 3000 LBS HOUSING AND CUTTER WEIGHT ~ 395 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-165",
      "name": "16\" 600# HOT TAP M-120 TYPE TAPPING MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "16\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 165,
      "dimensions": [
        "162\"",
        "20\"",
        "29\"",
        "33\"",
        "5\"",
        "130\"",
        "34\"",
        "30\"",
        "16\""
      ],
      "weights": [
        "WEIGHT ~ 3000 LBS",
        "WEIGHT ~ 590 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "162\" 20\" 29\" 33\" 5\" 130\" 34\" 30\" 16\" 600# HOT TAP M-120 TYPE TAPPING MACHINE MEASURING ROD TAPPING MACHINE WEIGHT ~ 3000 LBS HOUSING AND CUTTER WEIGHT ~ 590 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-166",
      "name": "18\" 150# HOT TAP M-120 TYPE TAPPING MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "18\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 166,
      "dimensions": [
        "162\"",
        "20\"",
        "29\"",
        "33\"",
        "5\"",
        "130\"",
        "34\"",
        "30\"",
        "18\""
      ],
      "weights": [
        "WEIGHT ~ 3000 LBS",
        "WEIGHT ~ 390 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "162\" 20\" 29\" 33\" 5\" 130\" 34\" 30\" 18\" 150# HOT TAP M-120 TYPE TAPPING MACHINE MEASURING ROD TAPPING MACHINE WEIGHT ~ 3000 LBS HOUSING AND CUTTER WEIGHT ~ 390 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-167",
      "name": "18\" 300# HOT TAP M-120 TYPE TAPPING MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "18\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 167,
      "dimensions": [
        "162\"",
        "20\"",
        "29\"",
        "33\"",
        "5\"",
        "130\"",
        "34\"",
        "30\"",
        "18\""
      ],
      "weights": [
        "WEIGHT ~ 3000 LBS",
        "WEIGHT ~ 540 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "162\" 20\" 29\" 33\" 5\" 130\" 34\" 30\" 18\" 300# HOT TAP M-120 TYPE TAPPING MACHINE MEASURING ROD TAPPING MACHINE WEIGHT ~ 3000 LBS HOUSING AND CUTTER WEIGHT ~ 540 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-168",
      "name": "18\" 600# HOT TAP M-120 TYPE TAPPING MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "18\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 168,
      "dimensions": [
        "162\"",
        "21\"",
        "29\"",
        "33\"",
        "5\"",
        "130\"",
        "34\"",
        "30\"",
        "18\""
      ],
      "weights": [
        "WEIGHT ~ 3000 LBS",
        "WEIGHT ~ 650 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "162\" 21\" 29\" 33\" 5\" 130\" 34\" 30\" 18\" 600# HOT TAP M-120 TYPE TAPPING MACHINE MEASURING ROD TAPPING MACHINE WEIGHT ~ 3000 LBS HOUSING AND CUTTER WEIGHT ~ 650 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-169",
      "name": "20\" 150# HOT TAP M-120 TYPE TAPPING MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "20\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 169,
      "dimensions": [
        "162\"",
        "21\"",
        "29\"",
        "33\"",
        "5\"",
        "130\"",
        "34\"",
        "30\"",
        "20\""
      ],
      "weights": [
        "WEIGHT ~ 3000 LBS",
        "WEIGHT ~ 530 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "162\" 21\" 29\" 33\" 5\" 130\" 34\" 30\" 20\" 150# HOT TAP M-120 TYPE TAPPING MACHINE MEASURING ROD TAPPING MACHINE WEIGHT ~ 3000 LBS HOUSING AND CUTTER WEIGHT ~ 530 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-170",
      "name": "20\" 300# HOT TAP M-120 TYPE TAPPING MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "20\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 170,
      "dimensions": [
        "162\"",
        "22\"",
        "29\"",
        "33\"",
        "5\"",
        "130\"",
        "34\"",
        "30\"",
        "20\""
      ],
      "weights": [
        "WEIGHT ~ 3000 LBS",
        "WEIGHT ~ 630 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "162\" 22\" 29\" 33\" 5\" 130\" 34\" 30\" 20\" 300# HOT TAP M-120 TYPE TAPPING MACHINE MEASURING ROD TAPPING MACHINE WEIGHT ~ 3000 LBS HOUSING AND CUTTER WEIGHT ~ 630 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-171",
      "name": "20\" 600# HOT TAP M-120 TYPE TAPPING MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "20\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 171,
      "dimensions": [
        "162\"",
        "23\"",
        "29\"",
        "33\"",
        "5\"",
        "130\"",
        "34\"",
        "30\"",
        "20\""
      ],
      "weights": [
        "WEIGHT ~ 3000 LBS",
        "WEIGHT ~ 840 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "162\" 23\" 29\" 33\" 5\" 130\" 34\" 30\" 20\" 600# HOT TAP M-120 TYPE TAPPING MACHINE MEASURING ROD TAPPING MACHINE WEIGHT ~ 3000 LBS HOUSING AND CUTTER WEIGHT ~ 840 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-172",
      "name": "24\" 150# HOT TAP M-120 TYPE TAPPING MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "24\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 172,
      "dimensions": [
        "162\"",
        "23\"",
        "29\"",
        "33\"",
        "5\"",
        "130\"",
        "34\"",
        "30\"",
        "24\""
      ],
      "weights": [
        "WEIGHT ~ 3000 LBS",
        "WEIGHT ~ 710 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "162\" 23\" 29\" 33\" 5\" 130\" 34\" 30\" 24\" 150# HOT TAP M-120 TYPE TAPPING MACHINE MEASURING ROD TAPPING MACHINE WEIGHT ~ 3000 LBS HOUSING AND CUTTER WEIGHT ~ 710 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-173",
      "name": "24\" 300# HOT TAP M-120 TYPE TAPPING MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "24\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 173,
      "dimensions": [
        "162\"",
        "26\"",
        "29\"",
        "33\"",
        "5\"",
        "130\"",
        "34\"",
        "30\"",
        "24\""
      ],
      "weights": [
        "WEIGHT ~ 3000 LBS",
        "WEIGHT ~ 935 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "162\" 26\" 29\" 33\" 5\" 130\" 34\" 30\" 24\" 300# HOT TAP M-120 TYPE TAPPING MACHINE MEASURING ROD TAPPING MACHINE WEIGHT ~ 3000 LBS HOUSING AND CUTTER WEIGHT ~ 935 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-174",
      "name": "24\" 600# HOT TAP M-120 TYPE TAPPING MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "24\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 174,
      "dimensions": [
        "162\"",
        "26\"",
        "33\"",
        "29\"",
        "5\"",
        "130\"",
        "34\"",
        "30\"",
        "24\""
      ],
      "weights": [
        "WEIGHT ~ 3000 LBS",
        "WEIGHT ~ 1275 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "162\" 26\" 33\" 29\" 5\" 130\" 34\" 30\" 24\" 600# HOT TAP M-120 TYPE TAPPING MACHINE MEASURING ROD TAPPING MACHINE WEIGHT ~ 3000 LBS HOUSING AND CUTTER WEIGHT ~ 1275 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-175",
      "name": "30\" 150# HOT TAP M-120 TYPE TAPPING MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "30\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 175,
      "dimensions": [
        "26\"",
        "162\"",
        "33\"",
        "29\"",
        "5\"",
        "130\"",
        "34\"",
        "30\""
      ],
      "weights": [
        "WEIGHT ~ 3000 LBS",
        "WEIGHT ~ 1010 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "26\" 162\" 33\" 29\" 5\" 130\" 34\" 30\" 30\" 150# HOT TAP M-120 TYPE TAPPING MACHINE MEASURING ROD TAPPING MACHINE WEIGHT ~ 3000 LBS HOUSING AND CUTTER WEIGHT ~ 1010 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-176",
      "name": "30\" 300# HOT TAP M-120 TYPE TAPPING MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "30\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 176,
      "dimensions": [
        "162\"",
        "28\"",
        "33\"",
        "29\"",
        "5\"",
        "130\"",
        "34\"",
        "30\""
      ],
      "weights": [
        "WEIGHT ~ 3000 LBS",
        "WEIGHT ~ 1635 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "162\" 28\" 33\" 29\" 5\" 130\" 34\" 30\" 30\" 300# HOT TAP M-120 TYPE TAPPING MACHINE MEASURING ROD TAPPING MACHINE WEIGHT ~ 3000 LBS HOUSING AND CUTTER WEIGHT ~ 1635 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-177",
      "name": "30\" 600# HOT TAP M-120 TYPE TAPPING MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "30\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 177,
      "dimensions": [
        "162\"",
        "29\"",
        "33\"",
        "5\"",
        "130\"",
        "34\"",
        "30\""
      ],
      "weights": [
        "WEIGHT ~ 3000 LBS",
        "WEIGHT ~ 2135 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "162\" 29\" 33\" 29\" 5\" 130\" 34\" 30\" 30\" 600# HOT TAP M-120 TYPE TAPPING MACHINE MEASURING ROD TAPPING MACHINE WEIGHT ~ 3000 LBS HOUSING AND CUTTER WEIGHT ~ 2135 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-178",
      "name": "36\" 150# HOT TAP M-120 TYPE TAPPING MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "36\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 178,
      "dimensions": [
        "162\"",
        "30\"",
        "33\"",
        "29\"",
        "5\"",
        "130\"",
        "34\"",
        "36\""
      ],
      "weights": [
        "WEIGHT ~ 3000 LBS",
        "WEIGHT ~ 2030 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "162\" 30\" 33\" 29\" 5\" 130\" 34\" 30\" 36\" 150# HOT TAP M-120 TYPE TAPPING MACHINE MEASURING ROD TAPPING MACHINE WEIGHT ~ 3000 LBS HOUSING AND CUTTER WEIGHT ~ 2030 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-179",
      "name": "36\" 300# HOT TAP M-120 TYPE TAPPING MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "36\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 179,
      "dimensions": [
        "162\"",
        "32\"",
        "33\"",
        "29\"",
        "5\"",
        "130\"",
        "34\"",
        "30\"",
        "36\""
      ],
      "weights": [
        "WEIGHT ~ 3000 LBS",
        "WEIGHT ~ 3080 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "162\" 32\" 33\" 29\" 5\" 130\" 34\" 30\" 36\" 300# HOT TAP M-120 TYPE TAPPING MACHINE MEASURING ROD TAPPING MACHINE WEIGHT ~ 3000 LBS HOUSING AND CUTTER WEIGHT ~ 3080 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-180",
      "name": "36\" 600# HOT TAP M-120 TYPE TAPPING MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "36\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 180,
      "dimensions": [
        "162\"",
        "34\"",
        "33\"",
        "29\"",
        "5\"",
        "130\"",
        "30\"",
        "36\""
      ],
      "weights": [
        "WEIGHT ~ 3000 LBS",
        "WEIGHT ~ 3400 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "162\" 34\" 33\" 29\" 5\" 130\" 34\" 30\" 36\" 600# HOT TAP M-120 TYPE TAPPING MACHINE MEASURING ROD TAPPING MACHINE WEIGHT ~ 3000 LBS HOUSING AND CUTTER WEIGHT ~ 3400 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-181",
      "name": "48\" 150# HOT TAP M-120 TYPE TAPPING MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "48\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 181,
      "dimensions": [
        "162\"",
        "35\"",
        "33\"",
        "29\"",
        "5\"",
        "130\"",
        "34\"",
        "30\"",
        "48\""
      ],
      "weights": [
        "WEIGHT ~ 3000 LBS",
        "WEIGHT ~ 5500 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "162\" 35\" 33\" 29\" 5\" 130\" 34\" 30\" 48\" 150# HOT TAP M-120 TYPE TAPPING MACHINE MEASURING ROD TAPPING MACHINE WEIGHT ~ 3000 LBS HOUSING AND CUTTER WEIGHT ~ 5500 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-182",
      "name": "IP-914-80 Hot Tap Machine Specifications",
      "type": "Hot Tap Stack-Up",
      "range": "IP-914-80",
      "use": "Machine specifications and operating limits. See the original sheet.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 182,
      "dimensions": [],
      "weights": [],
      "notes": [],
      "text": "IP-914-80 hot tap machine. Scanned specification sheet. Verify pressure, temperature and other operating limits on the original PDF page."
    },
    {
      "id": "hot-tap-stackups-pdf-183",
      "name": "8\" 150# HOT TAP IP-914 - 80\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "8\", 80\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 183,
      "dimensions": [
        "137\"",
        "15\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "92\"",
        "8\"",
        "80\""
      ],
      "weights": [
        "WEIGHT ~ 2200 LBS",
        "WEIGHT ~ 115 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "137\" 15\" 42\" 28\" 16\" 26\" 92\" 8\" 150# HOT TAP IP-914 - 80\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2200 LBS HOUSING AND CUTTER WEIGHT ~ 115 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-184",
      "name": "8\" 300# HOT TAP IP-914 - 80\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "8\", 80\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 184,
      "dimensions": [
        "137\"",
        "15\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "92\"",
        "8\"",
        "80\""
      ],
      "weights": [
        "WEIGHT ~ 235 LBS",
        "WEIGHT ~ 2200 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "137\" 15\" HOUSING AND CUTTER WEIGHT ~ 235 LBS 42\" 28\" 16\" 26\" 92\" 8\" 300# HOT TAP IP-914 - 80\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2200 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-185",
      "name": "8\" 600# HOT TAP IP-914 - 80\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "8\", 80\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 185,
      "dimensions": [
        "137\"",
        "15\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "92\"",
        "8\"",
        "80\""
      ],
      "weights": [
        "WEIGHT ~ 2200 LBS",
        "WEIGHT ~ 185 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "137\" 15\" 42\" 28\" 16\" 26\" 92\" 8\" 600# HOT TAP IP-914 - 80\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2200 LBS HOUSING AND CUTTER WEIGHT ~ 185 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-186",
      "name": "10\" 150# HOT TAP IP-914 - 80\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "10\", 80\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 186,
      "dimensions": [
        "137\"",
        "16\"",
        "42\"",
        "28\"",
        "26\"",
        "92\"",
        "10\"",
        "80\""
      ],
      "weights": [
        "WEIGHT ~ 2200 LBS",
        "WEIGHT ~ 155 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "137\" 16\" 42\" 28\" 16\" 26\" 92\" 10\" 150# HOT TAP IP-914 - 80\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2200 LBS HOUSING AND CUTTER WEIGHT ~ 155 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-187",
      "name": "10\" 300# HOT TAP IP-914 - 80\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "10\", 80\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 187,
      "dimensions": [
        "137\"",
        "16\"",
        "42\"",
        "28\"",
        "26\"",
        "92\"",
        "10\"",
        "80\""
      ],
      "weights": [
        "WEIGHT ~ 2200 LBS",
        "WEIGHT ~ 190 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "137\" 16\" 42\" 28\" 16\" 26\" 92\" 10\" 300# HOT TAP IP-914 - 80\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2200 LBS HOUSING AND CUTTER WEIGHT ~ 190 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-188",
      "name": "10\" 600# HOT TAP IP-914 - 80\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "10\", 80\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 188,
      "dimensions": [
        "137\"",
        "17\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "92\"",
        "10\"",
        "80\""
      ],
      "weights": [
        "WEIGHT ~ 2200 LBS",
        "WEIGHT ~ 200 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "137\" 17\" 42\" 28\" 16\" 26\" 92\" 10\" 600# HOT TAP IP-914 - 80\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2200 LBS HOUSING AND CUTTER WEIGHT ~ 200 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-189",
      "name": "12\" 150# HOT TAP IP-914 - 80\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "12\", 80\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 189,
      "dimensions": [
        "137\"",
        "17\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "92\"",
        "12\"",
        "80\""
      ],
      "weights": [
        "WEIGHT ~ 2200 LBS",
        "WEIGHT ~ 220 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "137\" 17\" 42\" 28\" 16\" 26\" 92\" 12\" 150# HOT TAP IP-914 - 80\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2200 LBS HOUSING AND CUTTER WEIGHT ~ 220 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-190",
      "name": "12\" 300# HOT TAP IP-914 - 80\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "12\", 80\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 190,
      "dimensions": [
        "137\"",
        "17\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "92\"",
        "12\"",
        "80\""
      ],
      "weights": [
        "WEIGHT ~ 2200 LBS",
        "WEIGHT ~ 260 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "137\" 17\" 42\" 28\" 16\" 26\" 92\" 12\" 300# HOT TAP IP-914 - 80\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2200 LBS HOUSING AND CUTTER WEIGHT ~ 260 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-191",
      "name": "12\" 600# HOT TAP IP-914 - 80\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "12\", 80\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 191,
      "dimensions": [
        "137\"",
        "18\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "92\"",
        "12\"",
        "80\""
      ],
      "weights": [
        "WEIGHT ~ 2200 LBS",
        "WEIGHT ~ 320 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "137\" 18\" 42\" 28\" 16\" 26\" 92\" 12\" 600# HOT TAP IP-914 - 80\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2200 LBS HOUSING AND CUTTER WEIGHT ~ 320 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-192",
      "name": "14\" 150# HOT TAP IP-914 - 80\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "14\", 80\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 192,
      "dimensions": [
        "137\"",
        "18\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "92\"",
        "14\"",
        "80\""
      ],
      "weights": [
        "WEIGHT ~ 2200 LBS",
        "WEIGHT ~ 305 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "137\" 18\" 42\" 28\" 16\" 26\" 92\" 14\" 150# HOT TAP IP-914 - 80\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2200 LBS HOUSING AND CUTTER WEIGHT ~ 305 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-193",
      "name": "14\" 300# HOT TAP IP-914 - 80\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "14\", 80\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 193,
      "dimensions": [
        "137\"",
        "18\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "92\"",
        "14\"",
        "80\""
      ],
      "weights": [
        "WEIGHT ~ 2200 LBS",
        "WEIGHT ~ 422 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "137\" 18\" 42\" 28\" 16\" 26\" 92\" 14\" 300# HOT TAP IP-914 - 80\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2200 LBS HOUSING AND CUTTER WEIGHT ~ 422 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-194",
      "name": "14\" 600# HOT TAP IP-914 - 80\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "14\", 80\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 194,
      "dimensions": [
        "137\"",
        "19\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "92\"",
        "14\"",
        "80\""
      ],
      "weights": [
        "WEIGHT ~ 2200 LBS",
        "WEIGHT ~ 457 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "137\" 19\" 42\" 28\" 16\" 26\" 92\" 14\" 600# HOT TAP IP-914 - 80\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2200 LBS HOUSING AND CUTTER WEIGHT ~ 457 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-195",
      "name": "16\" 150# HOT TAP IP-914 - 80\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "16\", 80\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 195,
      "dimensions": [
        "137\"",
        "19\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "92\"",
        "80\""
      ],
      "weights": [
        "WEIGHT ~ 2200 LBS",
        "WEIGHT ~ 360 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "137\" 19\" 42\" 28\" 16\" 26\" 92\" 16\" 150# HOT TAP IP-914 - 80\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2200 LBS HOUSING AND CUTTER WEIGHT ~ 360 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-196",
      "name": "16\" 300# HOT TAP IP-914 - 80\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "16\", 80\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 196,
      "dimensions": [
        "137\"",
        "19\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "92\"",
        "80\""
      ],
      "weights": [
        "WEIGHT ~ 2200 LBS",
        "WEIGHT ~ 395 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "137\" 19\" 42\" 28\" 16\" 26\" 92\" 16\" 300# HOT TAP IP-914 - 80\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2200 LBS HOUSING AND CUTTER WEIGHT ~ 395 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-197",
      "name": "16\" 600# HOT TAP IP-914 - 80\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "16\", 80\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 197,
      "dimensions": [
        "137\"",
        "20\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "92\"",
        "80\""
      ],
      "weights": [
        "WEIGHT ~ 2200 LBS",
        "WEIGHT ~ 590 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "137\" 20\" 42\" 28\" 16\" 26\" 92\" 16\" 600# HOT TAP IP-914 - 80\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2200 LBS HOUSING AND CUTTER WEIGHT ~ 590 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-198",
      "name": "18\" 150# HOT TAP IP-914 - 80\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "18\", 80\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 198,
      "dimensions": [
        "137\"",
        "20\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "92\"",
        "18\"",
        "80\""
      ],
      "weights": [
        "WEIGHT ~ 2200 LBS",
        "WEIGHT ~ 390 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "137\" 20\" 42\" 28\" 16\" 26\" 92\" 18\" 150# HOT TAP IP-914 - 80\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2200 LBS HOUSING AND CUTTER WEIGHT ~ 390 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-199",
      "name": "18\" 300# HOT TAP IP-914 - 80\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "18\", 80\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 199,
      "dimensions": [
        "137\"",
        "20\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "92\"",
        "18\"",
        "80\""
      ],
      "weights": [
        "WEIGHT ~ 2200 LBS",
        "WEIGHT ~ 540 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "137\" 20\" 42\" 28\" 16\" 26\" 92\" 18\" 300# HOT TAP IP-914 - 80\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2200 LBS HOUSING AND CUTTER WEIGHT ~ 540 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-200",
      "name": "18\" 600# HOT TAP IP-914 - 80\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "18\", 80\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 200,
      "dimensions": [
        "118\"",
        "21\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "92\"",
        "18\"",
        "80\""
      ],
      "weights": [
        "WEIGHT ~ 2200 LBS",
        "WEIGHT ~ 650 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "118\" 21\" 42\" 28\" 16\" 26\" 92\" 18\" 600# HOT TAP IP-914 - 80\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2200 LBS HOUSING AND CUTTER WEIGHT ~ 650 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-201",
      "name": "20\" 150# HOT TAP IP-914 - 80\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "20\", 80\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 201,
      "dimensions": [
        "137\"",
        "21\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "92\"",
        "20\"",
        "80\""
      ],
      "weights": [
        "WEIGHT ~ 2200 LBS",
        "WEIGHT ~ 530 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "137\" 21\" 42\" 28\" 16\" 26\" 92\" 20\" 150# HOT TAP IP-914 - 80\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2200 LBS HOUSING AND CUTTER WEIGHT ~ 530 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-202",
      "name": "20\" 300# HOT TAP IP-914 - 80\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "20\", 80\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 202,
      "dimensions": [
        "118\"",
        "22\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "92\"",
        "20\"",
        "80\""
      ],
      "weights": [
        "WEIGHT ~ 2200 LBS",
        "WEIGHT ~ 630 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "118\" 22\" 42\" 28\" 16\" 26\" 92\" 20\" 300# HOT TAP IP-914 - 80\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2200 LBS HOUSING AND CUTTER WEIGHT ~ 630 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-203",
      "name": "20\" 600# HOT TAP IP-914 - 80\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "20\", 80\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 203,
      "dimensions": [
        "137\"",
        "23\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "92\"",
        "20\"",
        "80\""
      ],
      "weights": [
        "WEIGHT ~ 2200 LBS",
        "WEIGHT ~ 840 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "137\" 23\" 42\" 28\" 16\" 26\" 92\" 20\" 600# HOT TAP IP-914 - 80\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2200 LBS HOUSING AND CUTTER WEIGHT ~ 840 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-204",
      "name": "24\" 150# HOT TAP IP-914 - 80\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "24\", 80\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 204,
      "dimensions": [
        "137\"",
        "23\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "92\"",
        "24\"",
        "80\""
      ],
      "weights": [
        "WEIGHT ~ 2200 LBS",
        "WEIGHT ~ 710 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "137\" 23\" 42\" 28\" 16\" 26\" 92\" 24\" 150# HOT TAP IP-914 - 80\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2200 LBS HOUSING AND CUTTER WEIGHT ~ 710 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-205",
      "name": "24\" 300# HOT TAP IP-914 - 80\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "24\", 80\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 205,
      "dimensions": [
        "118\"",
        "26\"",
        "42\"",
        "28\"",
        "16\"",
        "92\"",
        "24\"",
        "80\""
      ],
      "weights": [
        "WEIGHT ~ 2200 LBS",
        "WEIGHT ~ 950 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "118\" 26\" 42\" 28\" 16\" 26\" 92\" 24\" 300# HOT TAP IP-914 - 80\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2200 LBS HOUSING AND CUTTER WEIGHT ~ 950 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-206",
      "name": "24\" 600# HOT TAP IP-914 - 80\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "24\", 80\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 206,
      "dimensions": [
        "137\"",
        "4\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "92\"",
        "24\"",
        "80\""
      ],
      "weights": [
        "WEIGHT ~ 2200 LBS",
        "WEIGHT ~ 1300 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "137\" 4\" 42\" 28\" 16\" 26\" 92\" 24\" 600# HOT TAP IP-914 - 80\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2200 LBS HOUSING AND CUTTER WEIGHT ~ 1300 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-207",
      "name": "30\" 150# HOT TAP IP-914 - 80\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "30\", 80\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 207,
      "dimensions": [
        "137\"",
        "26\"",
        "42\"",
        "28\"",
        "16\"",
        "92\"",
        "30\"",
        "80\""
      ],
      "weights": [
        "WEIGHT ~ 2200 LBS",
        "WEIGHT ~ 1010 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "137\" 26\" 42\" 28\" 16\" 26\" 92\" 30\" 150# HOT TAP IP-914 - 80\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2200 LBS HOUSING AND CUTTER WEIGHT ~ 1010 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-208",
      "name": "36\" 150# HOT TAP IP-914 - 80\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "36\", 80\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 208,
      "dimensions": [
        "137\"",
        "30\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "92\"",
        "36\"",
        "80\""
      ],
      "weights": [
        "WEIGHT ~ 2200 LBS",
        "WEIGHT ~ 2030 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "137\" 30\" 42\" 28\" 16\" 26\" 92\" 36\" 150# HOT TAP IP-914 - 80\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2200 LBS HOUSING AND CUTTER WEIGHT ~ 2030 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-209",
      "name": "IP-914-108 Hot Tap Machine Specifications",
      "type": "Hot Tap Stack-Up",
      "range": "IP-914-108",
      "use": "Machine specifications and operating limits. See the original sheet.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 209,
      "dimensions": [],
      "weights": [],
      "notes": [],
      "text": "IP-914-108 hot tap machine. Scanned specification sheet. Verify pressure, temperature and other operating limits on the original PDF page."
    },
    {
      "id": "hot-tap-stackups-pdf-210",
      "name": "8\" 150# HOT TAP IP-914 - 108\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "8\", 108\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 210,
      "dimensions": [
        "166\"",
        "15\"",
        "42\"",
        "28\"",
        "26\"",
        "16\"",
        "120\"",
        "8\"",
        "108\""
      ],
      "weights": [
        "WEIGHT ~ 2500 LBS",
        "WEIGHT ~ 115 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "166\" 15\" 42\" 28\" 26\" 16\" 120\" 8\" 150# HOT TAP IP-914 - 108\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2500 LBS HOUSING AND CUTTER WEIGHT ~ 115 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-211",
      "name": "8\" 300# HOT TAP IP-914 - 108\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "8\", 108\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 211,
      "dimensions": [
        "166\"",
        "15\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "120\"",
        "8\"",
        "108\""
      ],
      "weights": [
        "WEIGHT ~ 235 LBS",
        "WEIGHT ~ 2500 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "166\" 15\" HOUSING AND CUTTER WEIGHT ~ 235 LBS 42\" 28\" 16\" 26\" 120\" 8\" 300# HOT TAP IP-914 - 108\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2500 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-212",
      "name": "8\" 600# HOT TAP IP-914 - 108\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "8\", 108\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 212,
      "dimensions": [
        "166\"",
        "15\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "120\"",
        "8\"",
        "108\""
      ],
      "weights": [
        "WEIGHT ~ 2500 LBS",
        "WEIGHT ~ 185 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "166\" 15\" 42\" 28\" 16\" 26\" 120\" 8\" 600# HOT TAP IP-914 - 108\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2500 LBS HOUSING AND CUTTER WEIGHT ~ 185 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-213",
      "name": "10\" 150# HOT TAP IP-914 - 108\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "10\", 108\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 213,
      "dimensions": [
        "166\"",
        "16\"",
        "42\"",
        "28\"",
        "26\"",
        "120\"",
        "10\"",
        "108\""
      ],
      "weights": [
        "WEIGHT ~ 2500 LBS",
        "WEIGHT ~ 155 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "166\" 16\" 42\" 28\" 16\" 26\" 120\" 10\" 150# HOT TAP IP-914 - 108\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2500 LBS HOUSING AND CUTTER WEIGHT ~ 155 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-214",
      "name": "10\" 300# HOT TAP IP-914 - 108\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "10\", 108\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 214,
      "dimensions": [
        "166\"",
        "16\"",
        "42\"",
        "28\"",
        "26\"",
        "120\"",
        "10\"",
        "108\""
      ],
      "weights": [
        "WEIGHT ~ 2500 LBS",
        "WEIGHT ~ 190 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "166\" 16\" 42\" 28\" 16\" 26\" 120\" 10\" 300# HOT TAP IP-914 - 108\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2500 LBS HOUSING AND CUTTER WEIGHT ~ 190 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-215",
      "name": "10\" 600# HOT TAP IP-914 - 108\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "10\", 108\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 215,
      "dimensions": [
        "166\"",
        "17\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "120\"",
        "10\"",
        "108\""
      ],
      "weights": [
        "WEIGHT ~ 2500 LBS",
        "WEIGHT ~ 200 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "166\" 17\" 42\" 28\" 16\" 26\" 120\" 10\" 600# HOT TAP IP-914 - 108\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2500 LBS HOUSING AND CUTTER WEIGHT ~ 200 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-216",
      "name": "12\" 150# HOT TAP IP-914 - 108\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "12\", 108\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 216,
      "dimensions": [
        "166\"",
        "17\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "120\"",
        "12\"",
        "108\""
      ],
      "weights": [
        "WEIGHT ~ 2500 LBS",
        "WEIGHT ~ 220 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "166\" 17\" 42\" 28\" 16\" 26\" 120\" 12\" 150# HOT TAP IP-914 - 108\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2500 LBS HOUSING AND CUTTER WEIGHT ~ 220 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-217",
      "name": "12\" 300# HOT TAP IP-914 - 108\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "12\", 108\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 217,
      "dimensions": [
        "166\"",
        "17\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "120\"",
        "12\"",
        "108\""
      ],
      "weights": [
        "WEIGHT ~ 2500 LBS",
        "WEIGHT ~ 260 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "166\" 17\" 42\" 28\" 16\" 26\" 120\" 12\" 300# HOT TAP IP-914 - 108\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2500 LBS HOUSING AND CUTTER WEIGHT ~ 260 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-218",
      "name": "12\" 600# HOT TAP IP-914 - 108\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "12\", 108\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 218,
      "dimensions": [
        "166\"",
        "18\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "120\"",
        "12\"",
        "108\""
      ],
      "weights": [
        "WEIGHT ~ 2500 LBS",
        "WEIGHT ~ 320 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "166\" 18\" 42\" 28\" 16\" 26\" 120\" 12\" 600# HOT TAP IP-914 - 108\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2500 LBS HOUSING AND CUTTER WEIGHT ~ 320 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-219",
      "name": "14\" 150# HOT TAP IP-914 - 108\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "14\", 108\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 219,
      "dimensions": [
        "166\"",
        "18\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "120\"",
        "14\"",
        "108\""
      ],
      "weights": [
        "WEIGHT ~ 2500 LBS",
        "WEIGHT ~ 305 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "166\" 18\" 42\" 28\" 16\" 26\" 120\" 14\" 150# HOT TAP IP-914 - 108\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2500 LBS HOUSING AND CUTTER WEIGHT ~ 305 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-220",
      "name": "14\" 300# HOT TAP IP-914 - 108\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "14\", 108\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 220,
      "dimensions": [
        "166\"",
        "18\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "120\"",
        "14\"",
        "108\""
      ],
      "weights": [
        "WEIGHT ~ 2500 LBS",
        "WEIGHT ~ 422 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "166\" 18\" 42\" 28\" 16\" 26\" 120\" 14\" 300# HOT TAP IP-914 - 108\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2500 LBS HOUSING AND CUTTER WEIGHT ~ 422 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-221",
      "name": "14\" 600# HOT TAP IP-914 - 108\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "14\", 108\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 221,
      "dimensions": [
        "166\"",
        "19\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "120\"",
        "14\"",
        "108\""
      ],
      "weights": [
        "WEIGHT ~ 2500 LBS",
        "WEIGHT ~ 457 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "166\" 19\" 42\" 28\" 16\" 26\" 120\" 14\" 600# HOT TAP IP-914 - 108\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2500 LBS HOUSING AND CUTTER WEIGHT ~ 457 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-222",
      "name": "16\" 150# HOT TAP IP-914 - 108\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "16\", 108\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 222,
      "dimensions": [
        "166\"",
        "19\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "120\"",
        "108\""
      ],
      "weights": [
        "WEIGHT ~ 2500 LBS",
        "WEIGHT ~ 360 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "166\" 19\" 42\" 28\" 16\" 26\" 120\" 16\" 150# HOT TAP IP-914 - 108\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2500 LBS HOUSING AND CUTTER WEIGHT ~ 360 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-223",
      "name": "16\" 300# HOT TAP IP-914 - 108\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "16\", 108\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 223,
      "dimensions": [
        "166\"",
        "19\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "120\"",
        "108\""
      ],
      "weights": [
        "WEIGHT ~ 2500 LBS",
        "WEIGHT ~ 395 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "166\" 19\" 42\" 28\" 16\" 26\" 120\" 16\" 300# HOT TAP IP-914 - 108\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2500 LBS HOUSING AND CUTTER WEIGHT ~ 395 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-224",
      "name": "16\" 600# HOT TAP IP-914 - 108\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "16\", 108\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 224,
      "dimensions": [
        "166\"",
        "20\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "120\"",
        "108\""
      ],
      "weights": [
        "WEIGHT ~ 2500 LBS",
        "WEIGHT ~ 590 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "166\" 20\" 42\" 28\" 16\" 26\" 120\" 16\" 600# HOT TAP IP-914 - 108\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2500 LBS HOUSING AND CUTTER WEIGHT ~ 590 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-225",
      "name": "18\" 150# HOT TAP IP-914 - 108\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "18\", 108\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 225,
      "dimensions": [
        "166\"",
        "20\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "120\"",
        "18\"",
        "108\""
      ],
      "weights": [
        "WEIGHT ~ 2500 LBS",
        "WEIGHT ~ 390 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "166\" 20\" 42\" 28\" 16\" 26\" 120\" 18\" 150# HOT TAP IP-914 - 108\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2500 LBS HOUSING AND CUTTER WEIGHT ~ 390 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-226",
      "name": "18\" 300# HOT TAP IP-914 - 108\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "18\", 108\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 226,
      "dimensions": [
        "166\"",
        "20\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "120\"",
        "18\"",
        "108\""
      ],
      "weights": [
        "WEIGHT ~ 2500 LBS",
        "WEIGHT ~ 540 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "166\" 20\" 42\" 28\" 16\" 26\" 120\" 18\" 300# HOT TAP IP-914 - 108\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2500 LBS HOUSING AND CUTTER WEIGHT ~ 540 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-227",
      "name": "18\" 600# HOT TAP IP-914 - 108\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "18\", 108\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 227,
      "dimensions": [
        "166\"",
        "21\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "120\"",
        "18\"",
        "108\""
      ],
      "weights": [
        "WEIGHT ~ 2500 LBS",
        "WEIGHT ~ 650 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "166\" 21\" 42\" 28\" 16\" 26\" 120\" 18\" 600# HOT TAP IP-914 - 108\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2500 LBS HOUSING AND CUTTER WEIGHT ~ 650 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-228",
      "name": "20\" 150# HOT TAP IP-914 - 108\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "20\", 108\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 228,
      "dimensions": [
        "166\"",
        "21\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "120\"",
        "20\"",
        "108\""
      ],
      "weights": [
        "WEIGHT ~ 2500 LBS",
        "WEIGHT ~ 530 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "166\" 21\" 42\" 28\" 16\" 26\" 120\" 20\" 150# HOT TAP IP-914 - 108\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2500 LBS HOUSING AND CUTTER WEIGHT ~ 530 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-229",
      "name": "20\" 300# HOT TAP IP-914 - 108\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "20\", 108\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 229,
      "dimensions": [
        "166\"",
        "22\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "120\"",
        "20\"",
        "108\""
      ],
      "weights": [
        "WEIGHT ~ 2500 LBS",
        "WEIGHT ~ 630 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "166\" 22\" 42\" 28\" 16\" 26\" 120\" 20\" 300# HOT TAP IP-914 - 108\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2500 LBS HOUSING AND CUTTER WEIGHT ~ 630 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-230",
      "name": "20\" 600# HOT TAP IP-914 - 108\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "20\", 108\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 230,
      "dimensions": [
        "166\"",
        "23\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "120\"",
        "20\"",
        "108\""
      ],
      "weights": [
        "WEIGHT ~ 2500 LBS",
        "WEIGHT ~ 840 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "166\" 23\" 42\" 28\" 16\" 26\" 120\" 20\" 600# HOT TAP IP-914 - 108\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2500 LBS HOUSING AND CUTTER WEIGHT ~ 840 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-231",
      "name": "24\" 150# HOT TAP IP-914 - 108\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "24\", 108\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 231,
      "dimensions": [
        "166\"",
        "23\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "120\"",
        "24\"",
        "108\""
      ],
      "weights": [
        "WEIGHT ~ 2500 LBS",
        "WEIGHT ~ 710 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "166\" 23\" 42\" 28\" 16\" 26\" 120\" 24\" 150# HOT TAP IP-914 - 108\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2500 LBS HOUSING AND CUTTER WEIGHT ~ 710 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-232",
      "name": "24\" 300# HOT TAP IP-914 - 108\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "24\", 108\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 232,
      "dimensions": [
        "166\"",
        "26\"",
        "42\"",
        "28\"",
        "16\"",
        "120\"",
        "24\"",
        "108\""
      ],
      "weights": [
        "WEIGHT ~ 2500 LBS",
        "WEIGHT ~ 950 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "166\" 26\" 42\" 28\" 16\" 26\" 120\" 24\" 300# HOT TAP IP-914 - 108\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2500 LBS HOUSING AND CUTTER WEIGHT ~ 950 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-233",
      "name": "24\" 600# HOT TAP IP-914 - 108\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "24\", 108\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 233,
      "dimensions": [
        "166\"",
        "26\"",
        "42\"",
        "28\"",
        "16\"",
        "120\"",
        "24\"",
        "108\""
      ],
      "weights": [
        "WEIGHT ~ 2500 LBS",
        "WEIGHT ~ 1300 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "166\" 26\" 42\" 28\" 16\" 26\" 120\" 24\" 600# HOT TAP IP-914 - 108\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2500 LBS HOUSING AND CUTTER WEIGHT ~ 1300 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-234",
      "name": "30\" 150# HOT TAP IP-914 - 108\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "30\", 108\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 234,
      "dimensions": [
        "166\"",
        "26\"",
        "42\"",
        "28\"",
        "16\"",
        "120\"",
        "30\"",
        "108\""
      ],
      "weights": [
        "WEIGHT ~ 2500 LBS",
        "WEIGHT ~ 1010 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "166\" 26\" 42\" 28\" 16\" 26\" 120\" 30\" 150# HOT TAP IP-914 - 108\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2500 LBS HOUSING AND CUTTER WEIGHT ~ 1010 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-235",
      "name": "30\" 150# HOT TAP IP-914 - 108\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "30\", 108\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 235,
      "dimensions": [
        "166\"",
        "28\"",
        "42\"",
        "16\"",
        "26\"",
        "120\"",
        "30\"",
        "108\""
      ],
      "weights": [
        "WEIGHT ~ 2500 LBS",
        "WEIGHT ~ 1640 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "166\" 28\" 42\" 28\" 16\" 26\" 120\" 30\" 150# HOT TAP IP-914 - 108\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2500 LBS HOUSING AND CUTTER WEIGHT ~ 1640 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-236",
      "name": "30\" 600# HOT TAP IP-914 - 108\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "30\", 108\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 236,
      "dimensions": [
        "166\"",
        "29\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "120\"",
        "30\"",
        "108\""
      ],
      "weights": [
        "WEIGHT ~ 2500 LBS",
        "WEIGHT ~ 1010 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "166\" 29\" 42\" 28\" 16\" 26\" 120\" 30\" 600# HOT TAP IP-914 - 108\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2500 LBS HOUSING AND CUTTER WEIGHT ~ 1010 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-237",
      "name": "36\" 150# HOT TAP IP-914 - 108\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "36\", 108\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 237,
      "dimensions": [
        "166\"",
        "30\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "120\"",
        "36\"",
        "108\""
      ],
      "weights": [
        "WEIGHT ~ 2500 LBS",
        "WEIGHT ~ 2030 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "166\" 30\" 42\" 28\" 16\" 26\" 120\" 36\" 150# HOT TAP IP-914 - 108\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2500 LBS HOUSING AND CUTTER WEIGHT ~ 2030 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-238",
      "name": "36\" 300# HOT TAP IP-914 - 108\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "36\", 108\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 238,
      "dimensions": [
        "166\"",
        "32\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "120\"",
        "36\"",
        "108\""
      ],
      "weights": [
        "WEIGHT ~ 2500 LBS",
        "WEIGHT ~ 2030 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "166\" 32\" 42\" 28\" 16\" 26\" 120\" 36\" 300# HOT TAP IP-914 - 108\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2500 LBS HOUSING AND CUTTER WEIGHT ~ 2030 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-239",
      "name": "48\" 150# HOT TAP IP-914 - 108\" TRAVEL",
      "type": "Hot Tap Stack-Up",
      "range": "48\", 108\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 239,
      "dimensions": [
        "35\"",
        "166\"",
        "42\"",
        "28\"",
        "16\"",
        "26\"",
        "120\"",
        "48\"",
        "108\""
      ],
      "weights": [
        "WEIGHT ~ 2500 LBS",
        "WEIGHT ~ 5500 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "35\" 166\" 42\" 28\" 16\" 26\" 120\" 48\" 150# HOT TAP IP-914 - 108\" TRAVEL MEASURING ROD TAPPING MACHINE WEIGHT ~ 2500 LBS HOUSING AND CUTTER WEIGHT ~ 5500 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-240",
      "name": "CH-24 Hot Tap Machine Specifications",
      "type": "Hot Tap Stack-Up",
      "range": "CH-24",
      "use": "Machine specifications and operating limits. See the original sheet.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 240,
      "dimensions": [],
      "weights": [],
      "notes": [],
      "text": "CH-24 hot tap machine. Scanned specification sheet. Verify pressure, temperature and other operating limits on the original PDF page."
    },
    {
      "id": "hot-tap-stackups-pdf-241",
      "name": "HOT TAP MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "15\", 112\", 16\", 19\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 241,
      "dimensions": [
        "15\"",
        "112\"",
        "16\"",
        "19\"",
        "80\"",
        "8\""
      ],
      "weights": [
        "WEIGHT ~ 115 LBS",
        "WEIGHT ~ 1600 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "15\" 112\" HOUSING AND CUTTER WEIGHT ~ 115 LBS HOT TAP MACHINE WEIGHT ~ 1600 LBS 16\" 19\" 80\" 8\" 150# HOT TAP CH-24 HOT TAP MACHINE MEASURING ROD NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-242",
      "name": "HOT TAP MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "112\", 15\", 16\", 19\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 242,
      "dimensions": [
        "112\"",
        "15\"",
        "16\"",
        "19\"",
        "80\"",
        "8\""
      ],
      "weights": [
        "WEIGHT ~ 170 LBS",
        "WEIGHT ~ 1600 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "112\" 15\" HOUSING AND CUTTER WEIGHT ~ 170 LBS HOT TAP MACHINE WEIGHT ~ 1600 LBS 16\" 19\" 80\" 8\" 300# HOT TAP CH-24 HOT TAP MACHINE MEASURING ROD NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-243",
      "name": "HOT TAP MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "112\", 15\", 16\", 19\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 243,
      "dimensions": [
        "112\"",
        "15\"",
        "16\"",
        "19\"",
        "80\"",
        "8\""
      ],
      "weights": [
        "WEIGHT ~ 190 LBS",
        "WEIGHT ~ 1600 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "112\" 15\" HOUSING AND CUTTER WEIGHT ~ 190 LBS HOT TAP MACHINE WEIGHT ~ 1600 LBS 16\" 19\" 80\" 8\" 600# HOT TAP CH-24 HOT TAP MACHINE MEASURING ROD NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-244",
      "name": "HOT TAP MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "112\", 16\", 19\", 80\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 244,
      "dimensions": [
        "112\"",
        "16\"",
        "19\"",
        "80\"",
        "10\""
      ],
      "weights": [
        "WEIGHT ~ 155 LBS",
        "WEIGHT ~ 1600 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "112\" 16\" HOUSING AND CUTTER WEIGHT ~ 155 LBS HOT TAP MACHINE WEIGHT ~ 1600 LBS 16\" 19\" 80\" 10\" 150# HOT TAP CH-24 HOT TAP MACHINE MEASURING ROD NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-245",
      "name": "HOT TAP MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "112\", 16\", 19\", 80\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 245,
      "dimensions": [
        "112\"",
        "16\"",
        "19\"",
        "80\"",
        "10\""
      ],
      "weights": [
        "WEIGHT ~ 190 LBS",
        "WEIGHT ~ 1600 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "112\" 16\" HOUSING AND CUTTER WEIGHT ~ 190 LBS HOT TAP MACHINE WEIGHT ~ 1600 LBS 16\" 19\" 80\" 10\" 300# HOT TAP CH-24 HOT TAP MACHINE MEASURING ROD NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-246",
      "name": "HOT TAP MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "112\", 17\", 16\", 19\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 246,
      "dimensions": [
        "112\"",
        "17\"",
        "16\"",
        "19\"",
        "80\"",
        "10\""
      ],
      "weights": [
        "WEIGHT ~ 200 LBS",
        "WEIGHT ~ 1600 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "112\" 17\" HOUSING AND CUTTER WEIGHT ~ 200 LBS HOT TAP MACHINE WEIGHT ~ 1600 LBS 16\" 19\" 80\" 10\" 600# HOT TAP CH-24 HOT TAP MACHINE MEASURING ROD NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-247",
      "name": "HOT TAP MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "112\", 17\", 16\", 19\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 247,
      "dimensions": [
        "112\"",
        "17\"",
        "16\"",
        "19\"",
        "80\"",
        "12\""
      ],
      "weights": [
        "WEIGHT ~ 220 LBS",
        "WEIGHT ~ 1600 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "112\" 17\" HOUSING AND CUTTER WEIGHT ~ 220 LBS HOT TAP MACHINE WEIGHT ~ 1600 LBS 16\" 19\" 80\" 12\" 150# HOT TAP CH-24 HOT TAP MACHINE MEASURING ROD NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-248",
      "name": "HOT TAP MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "112\", 17\", 16\", 19\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 248,
      "dimensions": [
        "112\"",
        "17\"",
        "16\"",
        "19\"",
        "80\"",
        "12\""
      ],
      "weights": [
        "WEIGHT ~ 260 LBS",
        "WEIGHT ~ 1600 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "112\" 17\" HOUSING AND CUTTER WEIGHT ~ 260 LBS HOT TAP MACHINE WEIGHT ~ 1600 LBS 16\" 19\" 80\" 12\" 300# HOT TAP CH-24 HOT TAP MACHINE MEASURING ROD NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-249",
      "name": "HOT TAP MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "112\", 18\", 16\", 19\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 249,
      "dimensions": [
        "112\"",
        "18\"",
        "16\"",
        "19\"",
        "80\"",
        "12\""
      ],
      "weights": [
        "WEIGHT ~ 320 LBS",
        "WEIGHT ~ 1600 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "112\" 18\" HOUSING AND CUTTER WEIGHT ~ 320 LBS HOT TAP MACHINE WEIGHT ~ 1600 LBS 16\" 19\" 80\" 12\" 600# HOT TAP CH-24 HOT TAP MACHINE MEASURING ROD NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-250",
      "name": "HOT TAP MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "112\", 18\", 16\", 19\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 250,
      "dimensions": [
        "112\"",
        "18\"",
        "16\"",
        "19\"",
        "80\"",
        "14\""
      ],
      "weights": [
        "WEIGHT ~ 305 LBS",
        "WEIGHT ~ 1600 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "112\" 18\" HOUSING AND CUTTER WEIGHT ~ 305 LBS HOT TAP MACHINE WEIGHT ~ 1600 LBS 16\" 19\" 80\" 14\" 150# HOT TAP CH-24 HOT TAP MACHINE MEASURING ROD NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-251",
      "name": "HOT TAP MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "112\", 18\", 16\", 19\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 251,
      "dimensions": [
        "112\"",
        "18\"",
        "16\"",
        "19\"",
        "80\"",
        "14\""
      ],
      "weights": [
        "WEIGHT ~ 422 LBS",
        "WEIGHT ~ 1600 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "112\" 18\" HOUSING AND CUTTER WEIGHT ~ 422 LBS HOT TAP MACHINE WEIGHT ~ 1600 LBS 16\" 19\" 80\" 14\" 300# HOT TAP CH-24 HOT TAP MACHINE MEASURING ROD NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-252",
      "name": "HOT TAP MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "112\", 19\", 16\", 80\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 252,
      "dimensions": [
        "112\"",
        "19\"",
        "16\"",
        "80\"",
        "14\""
      ],
      "weights": [
        "WEIGHT ~ 457 LBS",
        "WEIGHT ~ 1600 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "112\" 19\" HOUSING AND CUTTER WEIGHT ~ 457 LBS HOT TAP MACHINE WEIGHT ~ 1600 LBS 16\" 19\" 80\" 14\" 600# HOT TAP CH-24 HOT TAP MACHINE MEASURING ROD NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-253",
      "name": "HOT TAP MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "112\", 19\", 16\", 80\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 253,
      "dimensions": [
        "112\"",
        "19\"",
        "16\"",
        "80\""
      ],
      "weights": [
        "WEIGHT ~ 360 LBS",
        "WEIGHT ~ 1600 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "112\" 19\" HOUSING AND CUTTER WEIGHT ~ 360 LBS HOT TAP MACHINE WEIGHT ~ 1600 LBS 16\" 19\" 80\" 16\" 150# HOT TAP CH-24 HOT TAP MACHINE MEASURING ROD NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-254",
      "name": "HOT TAP MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "112\", 19\", 16\", 80\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 254,
      "dimensions": [
        "112\"",
        "19\"",
        "16\"",
        "80\""
      ],
      "weights": [
        "WEIGHT ~ 395 LBS",
        "WEIGHT ~ 1600 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "112\" 19\" HOUSING AND CUTTER WEIGHT ~ 395 LBS HOT TAP MACHINE WEIGHT ~ 1600 LBS 16\" 19\" 80\" 16\" 300# HOT TAP CH-24 HOT TAP MACHINE MEASURING ROD NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-255",
      "name": "HOT TAP MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "112\", 20\", 16\", 19\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 255,
      "dimensions": [
        "112\"",
        "20\"",
        "16\"",
        "19\"",
        "80\""
      ],
      "weights": [
        "WEIGHT ~ 590 LBS",
        "WEIGHT ~ 1600 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "112\" 20\" HOUSING AND CUTTER WEIGHT ~ 590 LBS HOT TAP MACHINE WEIGHT ~ 1600 LBS 16\" 19\" 80\" 16\" 600# HOT TAP CH-24 HOT TAP MACHINE MEASURING ROD NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-256",
      "name": "HOT TAP MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "112\", 20\", 16\", 19\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 256,
      "dimensions": [
        "112\"",
        "20\"",
        "16\"",
        "19\"",
        "80\"",
        "18\""
      ],
      "weights": [
        "WEIGHT ~ 390 LBS",
        "WEIGHT ~ 1600 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "112\" 20\" HOUSING AND CUTTER WEIGHT ~ 390 LBS HOT TAP MACHINE WEIGHT ~ 1600 LBS 16\" 19\" 80\" 18\" 150# HOT TAP CH-24 HOT TAP MACHINE MEASURING ROD NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-257",
      "name": "HOT TAP MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "112\", 20\", 16\", 19\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 257,
      "dimensions": [
        "112\"",
        "20\"",
        "16\"",
        "19\"",
        "80\"",
        "18\""
      ],
      "weights": [
        "WEIGHT ~ 540 LBS",
        "WEIGHT ~ 1600 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "112\" 20\" HOUSING AND CUTTER WEIGHT ~ 540 LBS HOT TAP MACHINE WEIGHT ~ 1600 LBS 16\" 19\" 80\" 18\" 300# HOT TAP CH-24 HOT TAP MACHINE MEASURING ROD NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-258",
      "name": "HOT TAP MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "112\", 22\", 16\", 19\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 258,
      "dimensions": [
        "112\"",
        "22\"",
        "16\"",
        "19\"",
        "80\"",
        "18\""
      ],
      "weights": [
        "WEIGHT ~ 650 LBS",
        "WEIGHT ~ 1600 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "112\" 22\" HOUSING AND CUTTER WEIGHT ~ 650 LBS HOT TAP MACHINE WEIGHT ~ 1600 LBS 16\" 19\" 80\" 18\" 600# HOT TAP CH-24 HOT TAP MACHINE MEASURING ROD NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-259",
      "name": "HOT TAP MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "112\", 21\", 16\", 19\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 259,
      "dimensions": [
        "112\"",
        "21\"",
        "16\"",
        "19\"",
        "80\"",
        "20\""
      ],
      "weights": [
        "WEIGHT ~ 530 LBS",
        "WEIGHT ~ 1600 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "112\" 21\" HOUSING AND CUTTER WEIGHT ~ 530 LBS HOT TAP MACHINE WEIGHT ~ 1600 LBS 16\" 19\" 80\" 20\" 150# HOT TAP CH-24 HOT TAP MACHINE MEASURING ROD NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-260",
      "name": "HOT TAP MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "112\", 22\", 16\", 19\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 260,
      "dimensions": [
        "112\"",
        "22\"",
        "16\"",
        "19\"",
        "80\"",
        "20\""
      ],
      "weights": [
        "WEIGHT ~ 630 LBS",
        "WEIGHT ~ 1600 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "112\" 22\" HOUSING AND CUTTER WEIGHT ~ 630 LBS HOT TAP MACHINE WEIGHT ~ 1600 LBS 16\" 19\" 80\" 20\" 300# HOT TAP CH-24 HOT TAP MACHINE MEASURING ROD NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-261",
      "name": "HOT TAP MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "112\", 23\", 16\", 19\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 261,
      "dimensions": [
        "112\"",
        "23\"",
        "16\"",
        "19\"",
        "80\"",
        "20\""
      ],
      "weights": [
        "WEIGHT ~ 840 LBS",
        "WEIGHT ~ 1600 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "112\" 23\" HOUSING AND CUTTER WEIGHT ~ 840 LBS HOT TAP MACHINE WEIGHT ~ 1600 LBS 16\" 19\" 80\" 20\" 600# HOT TAP CH-24 HOT TAP MACHINE MEASURING ROD NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-262",
      "name": "HOT TAP MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "112\", 23\", 16\", 19\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 262,
      "dimensions": [
        "112\"",
        "23\"",
        "16\"",
        "19\"",
        "80\"",
        "24\""
      ],
      "weights": [
        "WEIGHT ~ 710 LBS",
        "WEIGHT ~ 1600 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "112\" 23\" HOUSING AND CUTTER WEIGHT ~ 710 LBS HOT TAP MACHINE WEIGHT ~ 1600 LBS 16\" 19\" 80\" 24\" 150# HOT TAP CH-24 HOT TAP MACHINE MEASURING ROD NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-263",
      "name": "HOT TAP MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "112\", 26\", 16\", 19\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 263,
      "dimensions": [
        "112\"",
        "26\"",
        "16\"",
        "19\"",
        "80\"",
        "24\""
      ],
      "weights": [
        "WEIGHT ~ 935 LBS",
        "WEIGHT ~ 1600 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "112\" 26\" HOUSING AND CUTTER WEIGHT ~ 935 LBS HOT TAP MACHINE WEIGHT ~ 1600 LBS 16\" 19\" 80\" 24\" 300# HOT TAP CH-24 HOT TAP MACHINE MEASURING ROD NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-264",
      "name": "HOT TAP MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "112\", 4\", 16\", 19\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 264,
      "dimensions": [
        "112\"",
        "4\"",
        "16\"",
        "19\"",
        "80\"",
        "24\""
      ],
      "weights": [
        "WEIGHT ~ 1300 LBS",
        "WEIGHT ~ 1600 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "112\" 4\" HOUSING AND CUTTER WEIGHT ~ 1300 LBS HOT TAP MACHINE WEIGHT ~ 1600 LBS 16\" 19\" 80\" 24\" 600# HOT TAP CH-24 HOT TAP MACHINE MEASURING ROD NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-265",
      "name": "HOT TAP MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "112\", 26\", 16\", 19\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 265,
      "dimensions": [
        "112\"",
        "26\"",
        "16\"",
        "19\"",
        "80\"",
        "30\""
      ],
      "weights": [
        "WEIGHT ~ 1010 LBS",
        "WEIGHT ~ 1600 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "112\" 26\" HOUSING AND CUTTER WEIGHT ~ 1010 LBS HOT TAP MACHINE WEIGHT ~ 1600 LBS 16\" 19\" 80\" 30\" 150# HOT TAP CH-24 HOT TAP MACHINE MEASURING ROD NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-266",
      "name": "HOT TAP MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "112\", 4\", 16\", 19\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 266,
      "dimensions": [
        "112\"",
        "4\"",
        "16\"",
        "19\"",
        "80\"",
        "30\""
      ],
      "weights": [
        "WEIGHT ~ 1000 LBS",
        "WEIGHT ~ 1600 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "112\" 4\" HOUSING AND CUTTER WEIGHT ~ 1000 LBS HOT TAP MACHINE WEIGHT ~ 1600 LBS 16\" 19\" 80\" 30\" 300# HOT TAP CH-24 HOT TAP MACHINE MEASURING ROD NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-267",
      "name": "HOT TAP MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "112\", 6\", 16\", 19\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 267,
      "dimensions": [
        "112\"",
        "6\"",
        "16\"",
        "19\"",
        "80\"",
        "30\""
      ],
      "weights": [
        "WEIGHT ~ 1400 LBS",
        "WEIGHT ~ 1600 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "112\" 6\" HOUSING AND CUTTER WEIGHT ~ 1400 LBS HOT TAP MACHINE WEIGHT ~ 1600 LBS 16\" 19\" 80\" 30\" 600# HOT TAP CH-24 HOT TAP MACHINE MEASURING ROD NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-268",
      "name": "HOT TAP MACHINE",
      "type": "Hot Tap Stack-Up",
      "range": "112\", 30\", 16\", 19\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 268,
      "dimensions": [
        "112\"",
        "30\"",
        "16\"",
        "19\"",
        "80\"",
        "36\""
      ],
      "weights": [
        "WEIGHT ~ 2030 LBS",
        "WEIGHT ~ 1600 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "112\" 30\" HOUSING AND CUTTER WEIGHT ~ 2030 LBS HOT TAP MACHINE WEIGHT ~ 1600 LBS 16\" 19\" 80\" 36\" 150# HOT TAP CH-24 HOT TAP MACHINE MEASURING ROD NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-269",
      "name": "C1-25/36 Hot Tap Machine Specifications",
      "type": "Hot Tap Stack-Up",
      "range": "C1-25/36",
      "use": "Machine specifications and operating limits. See the original sheet.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 269,
      "dimensions": [],
      "weights": [],
      "notes": [],
      "text": "C1-25/36 hot tap machine. Scanned specification sheet. Verify pressure, temperature and other operating limits on the original PDF page."
    },
    {
      "id": "hot-tap-stackups-pdf-270",
      "name": "4\" 150# HOT TAP MUELLER C 1-25",
      "type": "Hot Tap Stack-Up",
      "range": "4\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 270,
      "dimensions": [
        "40\"",
        "7\"",
        "11\"",
        "14\"",
        "10\"",
        "4\""
      ],
      "weights": [
        "WEIGHT ~ 210 LBS",
        "WEIGHT ~ 45 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "40\" 7\" 11\" TAPPING MACHINE WEIGHT ~ 210 LBS CUTTER/HOUSING WEIGHT ~ 45 LBS 14\" 10\" 4\" 150# HOT TAP MUELLER C 1-25 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-271",
      "name": "4\" 300# HOT TAP MUELLER C 1-25",
      "type": "Hot Tap Stack-Up",
      "range": "4\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 271,
      "dimensions": [
        "40\"",
        "11\"",
        "7\"",
        "14\"",
        "10\"",
        "4\""
      ],
      "weights": [
        "WEIGHT ~ 210 LBS",
        "WEIGHT ~ 60 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "40\" 11\" 7\" TAPPING MACHINE WEIGHT ~ 210 LBS CUTTER/HOUSING WEIGHT ~ 60 LBS 14\" 10\" 4\" 300# HOT TAP MUELLER C 1-25 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-272",
      "name": "6\" 150# HOT TAP MUELLER C 1-25",
      "type": "Hot Tap Stack-Up",
      "range": "6\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 272,
      "dimensions": [
        "40\"",
        "11\"",
        "7\"",
        "6\"",
        "14\"",
        "10\""
      ],
      "weights": [
        "WEIGHT ~ 210 LBS",
        "WEIGHT ~ 75 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "40\" 11\" 7\" TAPPING MACHINE WEIGHT ~ 210 LBS CUTTER/HOUSING WEIGHT ~ 75 LBS 6\" 150# HOT TAP MUELLER C 1-25 14\" 10\" NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-273",
      "name": "6\" 300# HOT TAP MUELLER C 1-25",
      "type": "Hot Tap Stack-Up",
      "range": "6\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 273,
      "dimensions": [
        "40\"",
        "11\"",
        "6\"",
        "14\"",
        "10\""
      ],
      "weights": [
        "WEIGHT ~ 210 LBS",
        "WEIGHT ~ 90 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "40\" 11\" 6\" TAPPING MACHINE WEIGHT ~ 210 LBS CUTTER/HOUSING WEIGHT ~ 90 LBS 6\" 300# HOT TAP MUELLER C 1-25 14\" 10\" NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-274",
      "name": "8\" 150# HOT TAP MUELLER C 1-25",
      "type": "Hot Tap Stack-Up",
      "range": "8\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 274,
      "dimensions": [
        "40\"",
        "11\"",
        "6\"",
        "8\"",
        "14\"",
        "10\""
      ],
      "weights": [
        "WEIGHT ~ 210 LBS",
        "WEIGHT ~ 87 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "40\" 11\" 6\" TAPPING MACHINE WEIGHT ~ 210 LBS CUTTER/HOUSING WEIGHT ~ 87 LBS 8\" 150# HOT TAP MUELLER C 1-25 14\" 10\" NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-275",
      "name": "8\" 300# HOT TAP MUELLER C 1-25",
      "type": "Hot Tap Stack-Up",
      "range": "8\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 275,
      "dimensions": [
        "40\"",
        "11\"",
        "6\"",
        "8\"",
        "14\"",
        "10\""
      ],
      "weights": [
        "WEIGHT ~ 210 LBS",
        "WEIGHT ~ 110 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "40\" 11\" 6\" TAPPING MACHINE WEIGHT ~ 210 LBS CUTTER/HOUSING WEIGHT ~ 110 LBS 8\" 300# HOT TAP MUELLER C 1-25 14\" 10\" NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-276",
      "name": "10\" 150# HOT TAP MUELLER C 1-25",
      "type": "Hot Tap Stack-Up",
      "range": "10\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 276,
      "dimensions": [
        "40\"",
        "11\"",
        "8\"",
        "10\"",
        "14\""
      ],
      "weights": [
        "WEIGHT ~ 210 LBS",
        "WEIGHT ~ 145 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "40\" 11\" 8\" TAPPING MACHINE WEIGHT ~ 210 LBS CUTTER/HOUSING WEIGHT ~ 145 LBS 10\" 150# HOT TAP MUELLER C 1-25 14\" 10\" NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-277",
      "name": "4\" 150# HOT TAP MUELLER C 1-36",
      "type": "Hot Tap Stack-Up",
      "range": "4\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 277,
      "dimensions": [
        "53\"",
        "11\"",
        "7\"",
        "14\"",
        "10\"",
        "4\""
      ],
      "weights": [
        "WEIGHT ~ 270 LBS",
        "WEIGHT ~ 45 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "53\" 11\" 7\" TAPPING MACHINE WEIGHT ~ 270 LBS CUTTER/HOUSING WEIGHT ~ 45 LBS 14\" 10\" 4\" 150# HOT TAP MUELLER C 1-36 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-278",
      "name": "4\" 300# HOT TAP MUELLER C 1-36",
      "type": "Hot Tap Stack-Up",
      "range": "4\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 278,
      "dimensions": [
        "53\"",
        "11\"",
        "7\"",
        "14\"",
        "10\"",
        "4\""
      ],
      "weights": [
        "WEIGHT ~ 270 LBS",
        "WEIGHT ~ 60 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "53\" 11\" 7\" TAPPING MACHINE WEIGHT ~ 270 LBS CUTTER/HOUSING WEIGHT ~ 60 LBS 14\" 10\" 4\" 300# HOT TAP MUELLER C 1-36 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-279",
      "name": "6\" 150# HOT TAP MUELLER C 1-36",
      "type": "Hot Tap Stack-Up",
      "range": "6\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 279,
      "dimensions": [
        "53\"",
        "11\"",
        "7\"",
        "6\"",
        "14\"",
        "10\""
      ],
      "weights": [
        "WEIGHT ~ 270 LBS",
        "WEIGHT ~ 75 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "53\" 11\" 7\" TAPPING MACHINE WEIGHT ~ 270 LBS CUTTER/HOUSING WEIGHT ~ 75 LBS 6\" 150# HOT TAP MUELLER C 1-36 14\" 10\" NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-280",
      "name": "6\" 300# HOT TAP MUELLER C 1-36",
      "type": "Hot Tap Stack-Up",
      "range": "6\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 280,
      "dimensions": [
        "53\"",
        "11\"",
        "6\"",
        "14\"",
        "10\""
      ],
      "weights": [
        "WEIGHT ~ 270 LBS",
        "WEIGHT ~ 90 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "53\" 11\" 6\" TAPPING MACHINE WEIGHT ~ 270 LBS CUTTER/HOUSING WEIGHT ~ 90 LBS 6\" 300# HOT TAP MUELLER C 1-36 14\" 10\" NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-281",
      "name": "8\" 150# HOT TAP MUELLER C 1-36",
      "type": "Hot Tap Stack-Up",
      "range": "8\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 281,
      "dimensions": [
        "53\"",
        "11\"",
        "6\"",
        "8\"",
        "14\"",
        "10\""
      ],
      "weights": [
        "WEIGHT ~ 270 LBS",
        "WEIGHT ~ 87 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "53\" 11\" 6\" TAPPING MACHINE WEIGHT ~ 270 LBS CUTTER/HOUSING WEIGHT ~ 87 LBS 8\" 150# HOT TAP MUELLER C 1-36 14\" 10\" NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-282",
      "name": "8\" 300# HOT TAP MUELLER C 1-36",
      "type": "Hot Tap Stack-Up",
      "range": "8\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 282,
      "dimensions": [
        "53\"",
        "11\"",
        "6\"",
        "8\"",
        "14\"",
        "10\""
      ],
      "weights": [
        "WEIGHT ~ 270 LBS",
        "WEIGHT ~ 110 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "53\" 11\" 6\" TAPPING MACHINE WEIGHT ~ 270 LBS CUTTER/HOUSING WEIGHT ~ 110 LBS 8\" 300# HOT TAP MUELLER C 1-36 14\" 10\" NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-283",
      "name": "10\" 150# HOT TAP MUELLER C 1-36",
      "type": "Hot Tap Stack-Up",
      "range": "10\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 283,
      "dimensions": [
        "53\"",
        "11\"",
        "6\"",
        "10\"",
        "14\""
      ],
      "weights": [
        "WEIGHT ~ 270 LBS",
        "WEIGHT ~ 145 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "53\" 11\" 6\" TAPPING MACHINE WEIGHT ~ 270 LBS CUTTER/HOUSING WEIGHT ~ 145 LBS 10\" 150# HOT TAP MUELLER C 1-36 14\" 10\" NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-284",
      "name": "10\" 300# HOT TAP MUELLER C 1-36",
      "type": "Hot Tap Stack-Up",
      "range": "10\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 284,
      "dimensions": [
        "53\"",
        "11\"",
        "10\"",
        "14\""
      ],
      "weights": [
        "WEIGHT ~ 270 LBS",
        "WEIGHT ~ 190 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "53\" 11\" 10\" TAPPING MACHINE WEIGHT ~ 270 LBS CUTTER/HOUSING WEIGHT ~ 190 LBS 10\" 300# HOT TAP MUELLER C 1-36 14\" 10\" NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-285",
      "name": "12\" 150# HOT TAP MUELLER C 1-36",
      "type": "Hot Tap Stack-Up",
      "range": "12\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 285,
      "dimensions": [
        "53\"",
        "11\"",
        "9\"",
        "12\"",
        "14\"",
        "10\""
      ],
      "weights": [
        "WEIGHT ~ 270 LBS",
        "WEIGHT ~ 200 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "53\" 11\" 9\" TAPPING MACHINE WEIGHT ~ 270 LBS CUTTER/HOUSING WEIGHT ~ 200 LBS 12\" 150# HOT TAP MUELLER C 1-36 14\" 10\" NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-286",
      "name": "12\" 300# HOT TAP MUELLER C 1-36",
      "type": "Hot Tap Stack-Up",
      "range": "12\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 286,
      "dimensions": [
        "53\"",
        "11\"",
        "9\"",
        "12\"",
        "14\"",
        "10\""
      ],
      "weights": [
        "WEIGHT ~ 270 LBS",
        "WEIGHT ~ 250 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "53\" 11\" 9\" TAPPING MACHINE WEIGHT ~ 270 LBS CUTTER/HOUSING WEIGHT ~ 250 LBS 12\" 300# HOT TAP MUELLER C 1-36 14\" 10\" NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-287",
      "name": "14\" 150# HOT TAP MUELLER C 1-36",
      "type": "Hot Tap Stack-Up",
      "range": "14\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 287,
      "dimensions": [
        "53\"",
        "11\"",
        "14\"",
        "10\""
      ],
      "weights": [
        "WEIGHT ~ 270 LBS",
        "WEIGHT ~ 235 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "53\" 11\" 11\" TAPPING MACHINE WEIGHT ~ 270 LBS CUTTER/HOUSING WEIGHT ~ 235 LBS 14\" 150# HOT TAP MUELLER C 1-36 14\" 10\" NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hot-tap-stackups-pdf-288",
      "name": "18\" 150# HOT TAP C 1-36",
      "type": "Hot Tap Stack-Up",
      "range": "18\"",
      "use": "Hot tap stack-up pages from the Tech pack.",
      "source": "Hot Tap Stackups.pdf",
      "sourcePage": 288,
      "dimensions": [
        "16.7\"",
        "53.1\"",
        "11\"",
        "14\"",
        "18\""
      ],
      "weights": [
        "WEIGHT ~ 237 LBS",
        "WEIGHT ~ 300 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "16.7\" 53.1\" C 1-36 TAPPING MACHINE WEIGHT ~ 237 LBS HOUSING/CUTTER WEIGHT ~ 300 LBS 11\" 14\" 18\" 150# HOT TAP C 1-36 NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "hi-stops-stack-ups-pdf-1",
      "name": "HI-STOP",
      "type": "Hi-Stop Stack-Up",
      "range": "4\", 500\", 2\", 1.5\"",
      "use": "Hi-Stop stack-up pages from the Tech pack.",
      "source": "Hi Stops Stack ups.pdf",
      "sourcePage": 1,
      "dimensions": [
        "4\"",
        ".500\"",
        "2\"",
        "1.5\"",
        "6\"",
        "7\"",
        "18\"",
        "28\""
      ],
      "weights": [
        "15 LBS",
        "WEIGHTLENGTHTAP MACHINE",
        "50 LBS 47\" 18\" T-101",
        "60 LBS 57\" 28\" T-101"
      ],
      "notes": [
        "NOTE: EQUIPMENT",
        "NOTE:"
      ],
      "text": "TAPPING MACHINE 4\" .500\" 600# HI-STOP HI-STOP FITTING 2\" X 1.5\" HOUSING 15 LBS \" A\" SEE TABLE 6\" 7\" NOTE: EQUIPMENT AVAILABLILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE. SAFETY FIRST - QUALITY ALWAYS \" A\" DIMENSIONS WEIGHTLENGTHTAP MACHINE 50 LBS 47\" 18\" T-101 60 LBS 57\" 28\" T-101"
    },
    {
      "id": "hi-stops-stack-ups-pdf-2",
      "name": ".750\" 600# HI-STOP",
      "type": "Hi-Stop Stack-Up",
      "range": "750\"",
      "use": "Hi-Stop stack-up pages from the Tech pack.",
      "source": "Hi Stops Stack ups.pdf",
      "sourcePage": 2,
      "dimensions": [
        "5\"",
        ".750\"",
        "2\"",
        "1.5\"",
        "6\"",
        "7\"",
        "18\"",
        "28\""
      ],
      "weights": [
        "15 LBS",
        "WEIGHTLENGTHTAP MACHINE",
        "50 LBS 47\" 18\" T-101",
        "60 LBS 57\" 28\" T-101"
      ],
      "notes": [
        "NOTE: EQUIPMENT",
        "NOTE:"
      ],
      "text": "NOTE: EQUIPMENT AVAILABLILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE. SAFETY FIRST - QUALITY ALWAYSHI-STOP FITTING 5\" .750\" 600# HI-STOP TAPPING MACHINE 2\" X 1.5\" HOUSING 15 LBS 6\" \" A\" SEE TABLE 7\" \" A\" DIMENSIONS WEIGHTLENGTHTAP MACHINE 50 LBS 47\" 18\" T-101 60 LBS 57\" 28\" T-101"
    },
    {
      "id": "hi-stops-stack-ups-pdf-3",
      "name": "HI-STOP",
      "type": "Hi-Stop Stack-Up",
      "range": "1\", 2\", 7\", 5\"",
      "use": "Hi-Stop stack-up pages from the Tech pack.",
      "source": "Hi Stops Stack ups.pdf",
      "sourcePage": 3,
      "dimensions": [
        "1\"",
        "2\"",
        "7\"",
        "5\"",
        "18\"",
        "28\""
      ],
      "weights": [
        "15 LBS",
        "WEIGHTLENGTHTAP MACHINE",
        "50 LBS 47\" 18\" T-101",
        "60 LBS 57\" 28\" T-101"
      ],
      "notes": [
        "NOTE: EQUIPMENT",
        "NOTE:"
      ],
      "text": "HI-STOP FITTING 1\" 600# HI-STOP TAPPING MACHINE 2\" HOUSING 15 LBS \" A\" SEE TABLE 7\" 5\" 5\" NOTE: EQUIPMENT AVAILABLILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE. SAFETY FIRST - QUALITY ALWAYS \" A\" DIMENSIONS WEIGHTLENGTHTAP MACHINE 50 LBS 47\" 18\" T-101 60 LBS 57\" 28\" T-101"
    },
    {
      "id": "hi-stops-stack-ups-pdf-4",
      "name": "HI-STOP",
      "type": "Hi-Stop Stack-Up",
      "range": "2\", 6\", 13\", 1.5\"",
      "use": "Hi-Stop stack-up pages from the Tech pack.",
      "source": "Hi Stops Stack ups.pdf",
      "sourcePage": 4,
      "dimensions": [
        "2\"",
        "6\"",
        "13\"",
        "1.5\"",
        "12\"",
        "18\"",
        "28\""
      ],
      "weights": [
        "25 LBS",
        "WEIGHTLENGTHTAP MACHINE",
        "50 LBS 47\" 18\" T-101",
        "60 LBS 57\" 28\" T-101"
      ],
      "notes": [
        "NOTE: EQUIPMENT",
        "NOTE:"
      ],
      "text": "NOTE: EQUIPMENT AVAILABLILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE. SAFETY FIRST - QUALITY ALWAYS 2\" 600# HOUSING 25 LBS 6\" HI-STOP FITTING 13\" TAPPING MACHINE 1.5\" 600# HI-STOP 12\" \" A\" SEE TABLE\" \" A\" DIMENSIONS WEIGHTLENGTHTAP MACHINE 50 LBS 47\" 18\" T-101 60 LBS 57\" 28\" T-101"
    },
    {
      "id": "hi-stops-stack-ups-pdf-5",
      "name": "2\" 600# HI-STOP",
      "type": "Hi-Stop Stack-Up",
      "range": "2\"",
      "use": "Hi-Stop stack-up pages from the Tech pack.",
      "source": "Hi Stops Stack ups.pdf",
      "sourcePage": 5,
      "dimensions": [
        "2\"",
        "3\"",
        "8 \"",
        "42\"",
        "66\""
      ],
      "weights": [
        "120 LBS",
        "160 LBS",
        "Meas. Rod WEIGHTLENGTHTAP MACHINE",
        "42\" 450 LBS 65\" 660 TM",
        "66\" 540 LBS 89\" 760 TM"
      ],
      "notes": [
        "NOTE: EQUIPMENT",
        "NOTE:"
      ],
      "text": "B NOTE: EQUIPMENT AVAILABLILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE. SAFETY FIRST - QUALITY ALWAYS 2\" 600# HI-STOP TAPPING MACHINE HOUSING 120 LBS TAPPING MACHINE 3\" 600# GATE VALVE 160 LBS 14 13 7 8 \" A\" SEE TABLE BELOW 9 15 8 B\" A\" DIMENSIONS Meas. Rod WEIGHTLENGTHTAP MACHINE 42\" 450 LBS 65\" 660 TM 66\" 540 LBS 89\" 760 TM"
    },
    {
      "id": "hi-stops-stack-ups-pdf-6",
      "name": "3\" 600# HI-STOP",
      "type": "Hi-Stop Stack-Up",
      "range": "3\"",
      "use": "Hi-Stop stack-up pages from the Tech pack.",
      "source": "Hi Stops Stack ups.pdf",
      "sourcePage": 6,
      "dimensions": [
        "8\"",
        "15\"",
        "3\"",
        "4\"",
        "10\"",
        "18\"",
        "9\"",
        "17\"",
        "42\"",
        "66\""
      ],
      "weights": [
        "150 LBS",
        "300 LBS",
        "Meas. Rod WEIGHTLENGTHTAP MACHINE",
        "42\" 450 LBS 65\" 660 TM",
        "66\" 540 LBS 89\" 760 TM"
      ],
      "notes": [
        "NOTE: EQUIPMENT",
        "NOTE:"
      ],
      "text": "B 8\" 15\" TAPPING MACHINE NOTE: EQUIPMENT AVAILABLILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE. SAFETY FIRST - QUALITY ALWAYS 3\" 600# HI-STOP TAPPING MACHINE HOUSING 150 LBS 4\" 600# GATE VALVE 300 LBS 10\" 18\" 10\" 9\" 17\" \" A\" SEE TABLE BELOW B\" A\" DIMENSIONS Meas. Rod WEIGHTLENGTHTAP MACHINE 42\" 450 LBS 65\" 660 TM 66\" 540 LBS 89\" 760 TM"
    },
    {
      "id": "hi-stops-stack-ups-pdf-7",
      "name": "4\" 600# HI-STOP",
      "type": "Hi-Stop Stack-Up",
      "range": "4\"",
      "use": "Hi-Stop stack-up pages from the Tech pack.",
      "source": "Hi Stops Stack ups.pdf",
      "sourcePage": 7,
      "dimensions": [
        "4\"",
        "21\"",
        "8\"",
        "15\"",
        "6\"",
        "11\"",
        "22\"",
        "12\"",
        "89\"",
        "42\"",
        "66\""
      ],
      "weights": [
        "200 LBS",
        "650 LBS",
        "Meas. Rod WEIGHTLENGTHTAP MACHINE",
        "42\" 450 LBS 65\" 660 TM",
        "66\" 540 LBS 89\" 760 TM"
      ],
      "notes": [
        "NOTE: EQUIPMENT",
        "NOTE:"
      ],
      "text": "66 NOTE: EQUIPMENT AVAILABLILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE. SAFETY FIRST - QUALITY ALWAYS TAPPING MACHINE HOUSING 200 LBS 4\" 600# HI-STOP 21\" 8\" 15\" TAPPING MACHINE 6\" 600# GATE VALVE 650 LBS 11\" 11\" 22\" 12\" 89\" B\" A\" DIMENSIONS Meas. Rod WEIGHTLENGTHTAP MACHINE 42\" 450 LBS 65\" 660 TM 66\" 540 LBS 89\" 760 TM"
    },
    {
      "id": "hi-stops-stack-ups-pdf-8",
      "name": "6\" 600# HI-STOP",
      "type": "Hi-Stop Stack-Up",
      "range": "6\"",
      "use": "Hi-Stop stack-up pages from the Tech pack.",
      "source": "Hi Stops Stack ups.pdf",
      "sourcePage": 8,
      "dimensions": [
        "29\"",
        "17\"",
        "39\"",
        "30\"",
        "34\"",
        "6\"",
        "8\"",
        "13\"",
        "15\"",
        "26\"",
        "22\"",
        "14\"",
        "120\"",
        "82\""
      ],
      "weights": [
        "300 LBS",
        "1000 LBS",
        "Meas. Rod WEIGHTLENGTHTAP MACHINE",
        "120\" 3000 LBS 162\" M-120",
        "82\" 1800 LBS 112\" 1200/M-72"
      ],
      "notes": [
        "NOTE: EQUIPMENT",
        "NOTE:"
      ],
      "text": "29\" 17\" 39\" PLANETARY B 30\" 34\" STANDARD NOTE: EQUIPMENT AVAILABLILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE. SAFETY FIRST - QUALITY ALWAYS HOUSING 300 LBS 6\" 600# HI-STOP TAPPING MACHINE TAPPING MACHINE 8\" 600# GATE VALVE 1000 LBS 13\" 15\" 26\" \" A\" SEE TABLE BELOW 22\" 14\" B\" A\" DIMENSIONS Meas. Rod WEIGHTLENGTHTAP MACHINE 120\" 3000 LBS 162\" M-120 82\" 1800 LBS 112\" 1200/M-72"
    },
    {
      "id": "hi-stops-stack-ups-pdf-9",
      "name": "8\" 600# HI-STOP",
      "type": "Hi-Stop Stack-Up",
      "range": "8\"",
      "use": "Hi-Stop stack-up pages from the Tech pack.",
      "source": "Hi Stops Stack ups.pdf",
      "sourcePage": 9,
      "dimensions": [
        "25\"",
        "8\"",
        "29\"",
        "17\"",
        "39\"",
        "30\"",
        "34\"",
        "10\"",
        "14\"",
        "18\"",
        "31\"",
        "120\"",
        "82\""
      ],
      "weights": [
        "375 LBS",
        "1500 LBS",
        "Meas. Rod WEIGHTLENGTHTAP MACHINE",
        "120\" 3000 LBS 162\" M-120",
        "82\" 1800 LBS 112\" 1200/M-72"
      ],
      "notes": [
        "NOTE: EQUIPMENT",
        "NOTE:"
      ],
      "text": "25\" 8\" 600# HI-STOP 29\" 17\" 39\" PLANETARY B 30\" 34\" STANDARD NOTE: EQUIPMENT AVAILABLILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE. SAFETY FIRST - QUALITY ALWAYS HOUSING 375 LBS TAPPING MACHINE TAPPING MACHINE 10\" 600# GATE VALVE 1500 LBS 14\" 18\" 17\" 31\" \" A\" SEE TABLE BELOW B\" A\" DIMENSIONS Meas. Rod WEIGHTLENGTHTAP MACHINE 120\" 3000 LBS 162\" M-120 82\" 1800 LBS 112\" 1200/M-72"
    },
    {
      "id": "hi-stops-stack-ups-pdf-10",
      "name": "10\" 600# HI-STOP",
      "type": "Hi-Stop Stack-Up",
      "range": "10\"",
      "use": "Hi-Stop stack-up pages from the Tech pack.",
      "source": "Hi Stops Stack ups.pdf",
      "sourcePage": 10,
      "dimensions": [
        "29\"",
        "17\"",
        "39\"",
        "34\"",
        "26\"",
        "10\"",
        "12\"",
        "30\"",
        "14\"",
        "18\"",
        "33\"",
        "22\"",
        "120\"",
        "82\""
      ],
      "weights": [
        "450 LBS",
        "2500 LBS",
        "Meas. Rod WEIGHTLENGTHTAP MACHINE",
        "120\" 3000 LBS 162\" M-120",
        "82\" 1800 LBS 112\" 1200/M-72"
      ],
      "notes": [
        "NOTE: EQUIPMENT",
        "NOTE:"
      ],
      "text": "29\" 17\" 39\" PLANETARY B STANDARD NOTE: EQUIPMENT AVAILABLILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE. SAFETY FIRST - QUALITY ALWAYS 34\" TAPPING MACHINE 26\" 10\" 600# HI-STOP 450 LBS HOUSING TAPPING MACHINE 12\" 600# GATE VALVE 2500 LBS 30\" 14\" 18\" 33\" \" A\" SEE TABLE BELOW 22\" B\" A\" DIMENSIONS Meas. Rod WEIGHTLENGTHTAP MACHINE 120\" 3000 LBS 162\" M-120 82\" 1800 LBS 112\" 1200/M-72"
    },
    {
      "id": "hi-stops-stack-ups-pdf-11",
      "name": "12\" 600# HI-STOP",
      "type": "Hi-Stop Stack-Up",
      "range": "12\"",
      "use": "Hi-Stop stack-up pages from the Tech pack.",
      "source": "Hi Stops Stack ups.pdf",
      "sourcePage": 11,
      "dimensions": [
        "29\"",
        "17\"",
        "39\"",
        "34\"",
        "12\"",
        "14\"",
        "26\"",
        "19\"",
        "13\"",
        "35\"",
        "30\"",
        "120\"",
        "82\""
      ],
      "weights": [
        "550 LBS",
        "2900 LBS",
        "Meas. Rod WEIGHTLENGTHTAP MACHINE",
        "120\" 3000 LBS 162\" M-120",
        "82\" 1800 LBS 112\" 1200/M-72"
      ],
      "notes": [
        "NOTE: EQUIPMENT",
        "NOTE:"
      ],
      "text": "29\" 17\" 39\" PLANETARY B 34\" TAPPING MACHINE HOUSING 550 LBS 27 12\" 600# HI-STOP TAPPING MACHINE 14\" 600# GATE VALVE 2900 LBS 26\" \" A\" SEE TABLE BELOW 19\" 13\" 35\" 30\" STANDARD NOTE: EQUIPMENT AVAILABLILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE. SAFETY FIRST - QUALITY ALWAYS B\" A\" DIMENSIONS Meas. Rod WEIGHTLENGTHTAP MACHINE 120\" 3000 LBS 162\" M-120 82\" 1800 LBS 112\" 1200/M-72"
    },
    {
      "id": "hi-stops-stack-ups-pdf-12",
      "name": "14\" 600# HI-STOP",
      "type": "Hi-Stop Stack-Up",
      "range": "14\"",
      "use": "Hi-Stop stack-up pages from the Tech pack.",
      "source": "Hi Stops Stack ups.pdf",
      "sourcePage": 12,
      "dimensions": [
        "29\"",
        "17\"",
        "39\"",
        "27\"",
        "14\"",
        "16\"",
        "20\"",
        "30\"",
        "34\"",
        "120\"",
        "82\""
      ],
      "weights": [
        "700 LBS",
        "4060 LBS",
        "Meas. Rod WEIGHTLENGTHTAP MACHINE",
        "120\" 3000 LBS 162\" M-120",
        "82\" 1800 LBS 112\" 1200/M-72"
      ],
      "notes": [
        "NOTE: EQUIPMENT",
        "NOTE:"
      ],
      "text": "29\" 17\" 39\" PLANETARY B TAPPING MACHINE HOUSING 700 LBS 27\" 14\" 600# HI-STOP TAPPING MACHINE 16\" 600# GATE VALVE 4060 LBS 14\" 20\" \" A\" SEE TABLE BELOW 39\" 30\" SAFETY FIRST - QUALITY ALWAYS 30\" STANDARD NOTE: EQUIPMENT AVAILABLILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE. 34\" B\" A\" DIMENSIONS Meas. Rod WEIGHTLENGTHTAP MACHINE 120\" 3000 LBS 162\" M-120 82\" 1800 LBS 112\" 1200/M-72"
    },
    {
      "id": "hi-stops-stack-ups-pdf-13",
      "name": "16\" 600# HI-STOP",
      "type": "Hi-Stop Stack-Up",
      "range": "16\"",
      "use": "Hi-Stop stack-up pages from the Tech pack.",
      "source": "Hi Stops Stack ups.pdf",
      "sourcePage": 13,
      "dimensions": [
        "29\"",
        "17\"",
        "39\"",
        "27\"",
        "16\"",
        "18\"",
        "21\"",
        "43\"",
        "32\"",
        "30\"",
        "34\"",
        "120\"",
        "82\""
      ],
      "weights": [
        "870 LBS",
        "5700 LBS",
        "Meas. Rod WEIGHTLENGTHTAP MACHINE",
        "120\" 3000 LBS 162\" M-120",
        "82\" 1800 LBS 112\" 1200/M-72"
      ],
      "notes": [
        "NOTE: EQUIPMENT",
        "NOTE:"
      ],
      "text": "29\" 17\" 39\" PLANETARY B TAPPING MACHINE HOUSING 870 LBS 27\" 16\" 600# HI-STOP TAPPING MACHINE 18\" 600# GATE VALVE 5700 LBS 16\" 21\" \" A\" SEE TABLE BELOW 43\" 32\" SAFETY FIRST - QUALITY ALWAYS 30\" STANDARD NOTE: EQUIPMENT AVAILABLILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE. 34\" B\" A\" DIMENSIONS Meas. Rod WEIGHTLENGTHTAP MACHINE 120\" 3000 LBS 162\" M-120 82\" 1800 LBS 112\" 1200/M-72"
    },
    {
      "id": "htp-stackups-pdf-1",
      "name": "HTP Specifications",
      "type": "HTP Reference",
      "range": "4\", 16\" | 1480PSI, 687PSI",
      "use": "HTP specifications and stack-up reference pages.",
      "source": "HTP Stackups.pdf",
      "sourcePage": 1,
      "dimensions": [
        "4\"",
        "16\""
      ],
      "weights": [],
      "notes": [],
      "text": "HTP Specifications 4\" Through 16\" PRESSURE/TEMPERATURE LIMITS Maximum Operating Pressure @ 100 deg F ------ 1480 PSI / 102 bar Maximum Operating Temperature @ 900 deg F / 482 deg C ------ 687 PSI / 47.4 bar"
    },
    {
      "id": "htp-stackups-pdf-2",
      "name": "Normal HTP Range 600# and 900#",
      "type": "HTP Reference",
      "range": "4\", 16\" | 1480 PSI, 687PSI",
      "use": "HTP specifications and stack-up reference pages.",
      "source": "HTP Stackups.pdf",
      "sourcePage": 2,
      "dimensions": [
        "4\"",
        "16\"",
        "6\"",
        "7/8\"",
        "1/2\"",
        "1\"",
        "1 1/8\"",
        "8 3/16\"",
        "2 1/2\"",
        "8\"",
        "4 1/2\"",
        "3-1/2\""
      ],
      "weights": [
        "Maximum Test Pressure 1480 PSI with 600#",
        "Normal HTP Range 600#",
        "and 900#",
        "900#"
      ],
      "notes": [],
      "text": "Function Rating/Operating Dimensions Maximum Operating Pressure 1480 PSI / 102 bar @ 100 deg F / 37.7 deg C Maximum Operating Temperature 900 deg F / 482 deg C @ 687 PSI / 47.7 bar Maximum Test Pressure 1480 PSI with 600# Flange Normal HTP Range 600# and 900# Size Range 4\" - 16\" Attaching Flange RTJ 4\" 600# RTJ and 6\" 600# RTJ RTJ 6\" 900# Attaching Flange Bolt Size RTJ 4\" 600# 7/8\"- 9 x 3-1/2\" RTJ 6\" 600# Flat Faced RTJ Flange 1\"-8 x 3-1/2\" Raced Face RTJ Flange 1\"-8 x 4\" RTJ 6\" 900# 1 1/8\" x 8 3/16\" when using the cooling spool RTJ Gasket Size R 37 for 4\" 600# R 45 for 6\" 600# and 6\" 900# Boring Bar Diameter 2 1/2\" for 8\" and below 4\" and 4 1/2\" for 8\" to 16\""
    },
    {
      "id": "htp-stackups-pdf-3",
      "name": "4\"/6\" HTP spherical fitting",
      "type": "HTP Reference",
      "range": "4\", 6\"",
      "use": "HTP specifications and stack-up reference pages.",
      "source": "HTP Stackups.pdf",
      "sourcePage": 3,
      "dimensions": [],
      "weights": [],
      "notes": [],
      "text": "4\"/6\" HTP spherical fitting. Scanned drawing. Verify dimensions and ratings on the original PDF page."
    },
    {
      "id": "htp-stackups-pdf-4",
      "name": "8\" HTP spherical fitting",
      "type": "HTP Reference",
      "range": "8\"",
      "use": "HTP specifications and stack-up reference pages.",
      "source": "HTP Stackups.pdf",
      "sourcePage": 4,
      "dimensions": [],
      "weights": [],
      "notes": [],
      "text": "8\" HTP spherical fitting. Scanned drawing. Verify dimensions and ratings on the original PDF page."
    },
    {
      "id": "htp-stackups-pdf-5",
      "name": "10\"/12\" HTP spherical fitting",
      "type": "HTP Reference",
      "range": "10\", 12\"",
      "use": "HTP specifications and stack-up reference pages.",
      "source": "HTP Stackups.pdf",
      "sourcePage": 5,
      "dimensions": [],
      "weights": [],
      "notes": [],
      "text": "10\"/12\" HTP spherical fitting. Scanned drawing. Verify dimensions and ratings on the original PDF page."
    },
    {
      "id": "htp-stackups-pdf-6",
      "name": "14\"/16\" HTP spherical fitting",
      "type": "HTP Reference",
      "range": "14\", 16\"",
      "use": "HTP specifications and stack-up reference pages.",
      "source": "HTP Stackups.pdf",
      "sourcePage": 6,
      "dimensions": [],
      "weights": [],
      "notes": [],
      "text": "14\"/16\" HTP spherical fitting. Scanned drawing. Verify dimensions and ratings on the original PDF page."
    },
    {
      "id": "mueller-stack-ups-pdf-1",
      "name": "3/4\" to 1\" Mueller Line Stops",
      "type": "Mueller Stack-Up",
      "range": "4\", 1\"",
      "use": "Mueller line stop stack-up pages.",
      "source": "Mueller Stack ups.pdf",
      "sourcePage": 1,
      "dimensions": [
        "3/4\"",
        "1\"",
        "1 1/2\"",
        "2 1/2\""
      ],
      "weights": [],
      "notes": [],
      "text": "Mueller Line Stop Specifications 3/4\" to 1\" Mueller Line Stops Maximum Pressure 150 PSI/10 bar @ 100 deg F/38 deg C Maximum Temperature 180 deg F/82 deg C 1 1/2\" to 2 1/2\" Mueller Line Stops Maximum Pressure 250 PSI/17 bar @ 100 deg F/38 deg C Maximum Temperature 225 deg F/107 deg C"
    },
    {
      "id": "mueller-stack-ups-pdf-2",
      "name": "3/4\" AND 1\" MUELLER LINE STOP",
      "type": "Mueller Stack-Up",
      "range": "4\", 1\"",
      "use": "Mueller line stop stack-up pages.",
      "source": "Mueller Stack ups.pdf",
      "sourcePage": 2,
      "dimensions": [
        "1.25\"",
        "3/4\"",
        "1\""
      ],
      "weights": [
        "WEIGHT ~ 5 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "B C HOUSING/CUTTER WEIGHT ~ 5 LBS 1.25\" BALL VALVE WEIGHT ~ 5 LBS 3/4\" AND 1\" MUELLER LINE STOP NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE. D A E"
    },
    {
      "id": "mueller-stack-ups-pdf-3",
      "name": "LINE STOP VALVE WEIGHT",
      "type": "Mueller Stack-Up",
      "range": "1 1/2\", 2\", 2 1/2\"",
      "use": "Mueller line stop stack-up pages.",
      "source": "Mueller Stack ups.pdf",
      "sourcePage": 3,
      "dimensions": [
        "1 1/2\"",
        "2\"",
        "2 1/2\""
      ],
      "weights": [
        "WEIGHT ~ 5 LBS",
        "LINE STOP VALVE WEIGHT",
        "1 1/2\" -2\" Mueller 15 LBS",
        "2 1/2\" Mueller 27 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "HOUSING AND CUTTER WEIGHT ~ 5 LBS LINE STOP VALVE WEIGHT 1 1/2\" -2\" Mueller 15 LBS 2 1/2\" Mueller 27 LBS 2\" and 2 1/2\" MUELLER LINE STOP NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE. A E C B D"
    },
    {
      "id": "qualitech-stackup-pdf-1",
      "name": "HOT TAP",
      "type": "Qualitech Stack-Up",
      "range": "7\", 76\", 29\", 2\"",
      "use": "Qualitech line stop and hot tap stack-up pages.",
      "source": "Qualitech Stackup.pdf",
      "sourcePage": 1,
      "dimensions": [
        "7\"",
        "76\"",
        "29\"",
        "2\"",
        "41\"",
        "23\""
      ],
      "weights": [
        "33 LBS",
        "60 LBS",
        "20 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT",
        "NOTE: ALL WEIGHT AND"
      ],
      "text": "HOT TAP QUALITECH VALVE 33 LBS 7\" 76\" TAPPING MACHINE 60 LBS COMPLETION PLUG 29\" COMPLETION PLUG MACHINE 20 LBS 2\" QUALITECH LINE STOP NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB NOTE: ALL WEIGHT AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE LINE STOP 41\" LINE STOP MACHINE 60 LBS VALVE 23\""
    },
    {
      "id": "qualitech-stackup-pdf-2",
      "name": "2\" stopping equipment",
      "type": "Qualitech Stack-Up",
      "range": "2\"",
      "use": "Qualitech line stop and hot tap stack-up pages.",
      "source": "Qualitech Stackup.pdf",
      "sourcePage": 2,
      "dimensions": [],
      "weights": [],
      "notes": [],
      "text": "2\" stopping equipment. Scanned drawing. Verify dimensions and ratings on the original PDF page."
    },
    {
      "id": "qualitech-stackup-pdf-3",
      "name": "3\" model style line stop for 3\" and 4\" NPS",
      "type": "Qualitech Stack-Up",
      "range": "3\", 4\"",
      "use": "Qualitech line stop and hot tap stack-up pages.",
      "source": "Qualitech Stackup.pdf",
      "sourcePage": 3,
      "dimensions": [],
      "weights": [],
      "notes": [],
      "text": "3\" model style line stop for 3\" and 4\" NPS. Scanned drawing. Verify dimensions and ratings on the original PDF page."
    },
    {
      "id": "qualitech-stackup-pdf-4",
      "name": "Qualitech Stackup",
      "type": "Qualitech Stack-Up",
      "range": "Qualitech",
      "use": "Qualitech line stop and hot tap stack-up pages.",
      "source": "Qualitech Stackup.pdf",
      "sourcePage": 4,
      "dimensions": [
        "12\"",
        "13\"",
        "44\"",
        "9\"",
        "6\"",
        "1-1/4\""
      ],
      "weights": [
        "lbs",
        "WEIGHT",
        "WEIGHT: 60 LBS"
      ],
      "notes": [],
      "text": "WPS: DC in REV REGISTRATION # F-003143 SIZE 1:8 308432 E lbs PERIMETER VOL. PROPRIETARY INFORMATION 4/24/16 SHEET 1 OF 3 ALL DIMENSIONS IN INCHES 0 \" SAFETY FIRST - QUALITY ALWAYS\" VOID VOL. SCALEDUKE ENERGY CHECKED BY: DRAWN BY: A ENGINEERING # 0.005 B.C. 3 CONFIDENTIAL AND WEIGHT UNLESS OTHERWISE SPECIFIED: ALL DIMENSIONS TYPICAL: MACHINED SURFACES: 250 BREAK SHARP CORNERS: 0.005\" TOLERANCES: FRACTIONAL 1/32 ANGULAR 1/2 TWO PLACE DECIMAL 0.01 THREE PLACE DECIMAL in 3 B.C. 12\" 13\" 44\" 9\" 6\" 1-1/4\" ACTUATOR WEIGHT: 60 LBS"
    },
    {
      "id": "qualitech-stackup-pdf-5",
      "name": "Qualitech Stackup",
      "type": "Qualitech Stack-Up",
      "range": "3\" 150# flange valve",
      "use": "Qualitech line stop and hot tap stack-up pages.",
      "source": "Qualitech Stackup.pdf",
      "sourcePage": 5,
      "dimensions": [
        "23\"",
        "3\"",
        "11-1/2\"",
        "19-1/2\"",
        "10-3/4\"",
        "5-3/4\"",
        "5-1/2\""
      ],
      "weights": [
        "lbs",
        "WEIGHT",
        "WEIGHT: 42 LBS"
      ],
      "notes": [],
      "text": "23\" 11-1/2\" 19-1/2\" 3\" NPT 10-3/4\" 5-3/4\" 5-1/2\" DRAWN BY: in DC CONFIDENTIAL AND 4/24/16 \" SAFETY FIRST - QUALITY ALWAYS\" 308432 E PERIMETER VOL. 0 PROPRIETARY INFORMATION lbs WPS: ALL DIMENSIONS IN INCHES REV 3 WEIGHT DUKE ENERGY SHEET 2 OF 3 SCALE REGISTRATION # F-003143 A ENGINEERING # B.C. 0.005 1:8 VOID VOL.CHECKED BY: SIZE UNLESS OTHERWISE SPECIFIED: ALL DIMENSIONS TYPICAL: MACHINED SURFACES: 250 BREAK SHARP CORNERS: 0.005\" TOLERANCES: FRACTIONAL 1/32 ANGULAR 1/2 TWO PLACE DECIMAL 0.01 THREE PLACE DECIMAL in 3 B.C. 3\" 150# FLANGE VALVE WEIGHT: 42 LBS"
    },
    {
      "id": "qualitech-stackup-pdf-6",
      "name": "Qualitech Stackup",
      "type": "Qualitech Stack-Up",
      "range": "Qualitech",
      "use": "Qualitech line stop and hot tap stack-up pages.",
      "source": "Qualitech Stackup.pdf",
      "sourcePage": 6,
      "dimensions": [
        "22\"",
        "3\"",
        "11-1/2\"",
        "10-1/4\""
      ],
      "weights": [
        "WEIGHT: 14 LBS",
        "lbs",
        "WEIGHT"
      ],
      "notes": [],
      "text": "PLUG SETTER WEIGHT: 14 LBS WPS: B.C. 1:6 CONFIDENTIAL AND in DC 3 REGISTRATION # F-003143 REV \" SAFETY FIRST - QUALITY ALWAYS\" PROPRIETARY INFORMATION 0.005 lbs SHEET 3 OF 3 DUKE ENERGY 308432 E PERIMETER VOL. ALL DIMENSIONS IN INCHES ENGINEERING # WEIGHT CHECKED BY: SCALE DRAWN BY: A 4/24/16 VOID VOL. 0 SIZE UNLESS OTHERWISE SPECIFIED: ALL DIMENSIONS TYPICAL: MACHINED SURFACES: 250 BREAK SHARP CORNERS: 0.005\" TOLERANCES: FRACTIONAL 1/32 ANGULAR 1/2 TWO PLACE DECIMAL 0.01 THREE PLACE DECIMAL in 3 B.C. 22\" 11-1/2\" 10-1/4\" 3\""
    },
    {
      "id": "qualitech-stackup-pdf-7",
      "name": "Line stop machine, valve and tapping machine layout",
      "type": "Qualitech Stack-Up",
      "range": "See drawing",
      "use": "Qualitech line stop and hot tap stack-up pages.",
      "source": "Qualitech Stackup.pdf",
      "sourcePage": 7,
      "dimensions": [],
      "weights": [],
      "notes": [],
      "text": "Line stop machine, valve and tapping machine layout. Scanned drawing. Verify dimensions and ratings on the original PDF page."
    },
    {
      "id": "qualitech-stackup-pdf-8",
      "name": "3\" stopping equipment",
      "type": "Qualitech Stack-Up",
      "range": "3\"",
      "use": "Qualitech line stop and hot tap stack-up pages.",
      "source": "Qualitech Stackup.pdf",
      "sourcePage": 8,
      "dimensions": [],
      "weights": [],
      "notes": [],
      "text": "3\" stopping equipment. Scanned drawing. Verify dimensions and ratings on the original PDF page."
    },
    {
      "id": "qualitech-stackup-pdf-9",
      "name": "STACK-UP",
      "type": "Qualitech Stack-Up",
      "range": "3\"",
      "use": "Qualitech line stop and hot tap stack-up pages.",
      "source": "Qualitech Stackup.pdf",
      "sourcePage": 9,
      "dimensions": [
        "3\""
      ],
      "weights": [
        "3\" SHORTCUT VALVE 19.8 LBS",
        "HOUSING 6 LBS",
        "QUALITECH VALVE 32.6 LBS",
        "TAPPING MACHINE 60 LBS"
      ],
      "notes": [],
      "text": "3\" SHORTCUT VALVE 19.8 LBS HOUSING 6 LBS QUALITECH VALVE 32.6 LBS STACK-UP TAPPING MACHINE 60 LBS 8.50 23.00 5.75 10.25 7.00 2.50 5.25 67.00 4.00 9.25 23.00 4.00 10.25 5.25"
    },
    {
      "id": "qualitech-stackup-pdf-10",
      "name": "HOT TAP",
      "type": "Qualitech Stack-Up",
      "range": "7\", 76\", 29\", 2\"",
      "use": "Qualitech line stop and hot tap stack-up pages.",
      "source": "Qualitech Stackup.pdf",
      "sourcePage": 10,
      "dimensions": [
        "7\"",
        "76\"",
        "29\"",
        "2\"",
        "41\"",
        "23\""
      ],
      "weights": [
        "33 LBS",
        "60 LBS",
        "20 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT",
        "NOTE: ALL WEIGHT AND"
      ],
      "text": "HOT TAP QUALITECH VALVE 33 LBS 7\" 76\" TAPPING MACHINE 60 LBS COMPLETION PLUG 29\" COMPLETION PLUG MACHINE 20 LBS 2\" QUALITECH LINE STOP NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB NOTE: ALL WEIGHT AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE LINE STOP 41\" LINE STOP MACHINE 60 LBS VALVE 23\""
    },
    {
      "id": "series-1-hyd-stack-ups-gate-valve-pdf-1",
      "name": "3\" -12\" HYDRAULIC LINE STOP MACHINE",
      "type": "Line Stop Stack-Up",
      "range": "3\", 12\"",
      "use": "Series 1 hydraulic gate valve stack-up pages.",
      "source": "Series 1 Hyd Stack ups gate valve.pdf",
      "sourcePage": 1,
      "dimensions": [
        "3\"",
        "12\"",
        "72\"",
        "2\"",
        "3/8\""
      ],
      "weights": [],
      "notes": [],
      "text": "3\" -12\" HYDRAULIC LINE STOP MACHINE 72\" Travel-3\" 150# to 12\" 150# and 3\" 600# to 12\" 600# PRESSURE/TEMPERATURE LIMITS Maximum Operating Pressure @ 100 deg F 72\" Travel -----------------1480 psi Maximum Operating Temperature 72\" Travel ---------------- -20 to 180 deg F @ 1376 psi Control Bar Diameter ---------2\" Control Bar Bolt Size ---------- 3/8\" x 3\" Shoulder Bolt"
    },
    {
      "id": "series-1-hyd-stack-ups-gate-valve-pdf-2",
      "name": "Normal Line Stop Range 150# & 600#",
      "type": "Line Stop Stack-Up",
      "range": "72\", 3\", 12\" | 1480 PSI, 1376 PSI",
      "use": "Series 1 hydraulic gate valve stack-up pages.",
      "source": "Series 1 Hyd Stack ups gate valve.pdf",
      "sourcePage": 2,
      "dimensions": [
        "72\"",
        "3\"",
        "12\"",
        "4\"",
        "1/2\"",
        "7/8\"",
        "5.276\"",
        "4.725\"",
        "0.275\"",
        "4.770\"",
        "4.350\"",
        "0.210\"",
        "4.270\"",
        "3.850\"",
        "3-1/2\""
      ],
      "weights": [
        "Weight With Out Housing 235 LBS"
      ],
      "notes": [],
      "text": "Function Rating/Operating Dimensions Maximum Operating Pressure 1480 PSI @ 100 deg F Maximum Operating Temperature -20 deg F to 180 deg F @ 1376 PSI Maximum Test Pressure 1480 PSI with 600# Flange Maximum Bar Travel 72\" Normal Line Stop Range 150# & 600# Size Range 3\" - 12\" Attaching Flange O-ring Smooth Face RTJ 4\" 600# Attaching Flange Bolt Size O-ring 1/2\"- 13 x 3-1/2\" RTJ Flat Faced RTJ Flange 7/8\"-9 x 3\" Raced Face RTJ Flange 7/8\"-9 x 3-1/2\" RTJ Gasket Size R 37 O-Ring Size #427 (5.276\" OD x 4.725\" ID 0.275\" Cross Section) #348 (4.770\" OD x 4.350\" ID 0.210\" Cross Section) #344 (4.270\" OD x 3.850\" ID 0.210\" Cross Section) Control Bar Diameter 2\" Control Bar Bolt Size 3/8\" x 3\" Shoulder Bolt Control Bar Bolt Nut Size 5/16\"- 18 Bar Lock Wrench Size 3/8\" Hex Key Weight With Out Housing 235 LBS"
    },
    {
      "id": "series-1-hyd-stack-ups-gate-valve-pdf-3",
      "name": "4 - 12 Hydraulic Line Stop Machine 3\" 150# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "3\"",
      "use": "Series 1 hydraulic gate valve stack-up pages.",
      "source": "Series 1 Hyd Stack ups gate valve.pdf",
      "sourcePage": 3,
      "dimensions": [
        "87\"",
        "11\"",
        "8\"",
        "4\"",
        "110\"",
        "3\"",
        "81 / 4 \""
      ],
      "weights": [
        "Line Stop Machine 235#",
        "Gate V alve 72#",
        "Housing 60#"
      ],
      "notes": [],
      "text": "87\" 11\" 8\" 4\" 110\" Line Stop Machine 235# 3\" 150# Gate V alve 72# Housing 60# 81 / 4 \" 4 - 12 Hydraulic Line Stop Machine 3\" 150# Line Stop"
    },
    {
      "id": "series-1-hyd-stack-ups-gate-valve-pdf-4",
      "name": "4 - 12 Hydraulic Line Stop Machine 3\" 600# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "3\"",
      "use": "Series 1 hydraulic gate valve stack-up pages.",
      "source": "Series 1 Hyd Stack ups gate valve.pdf",
      "sourcePage": 4,
      "dimensions": [
        "87\"",
        "11\"",
        "14\"",
        "35 / 8 \"",
        "115 5/8\"",
        "3\"",
        "65 / 8 \""
      ],
      "weights": [
        "Line Stop Machine 235#",
        "Gate V alve 197#",
        "Housing 65#"
      ],
      "notes": [],
      "text": "87\" 11\" 14\" 35 / 8 \" 115 5/8\" Line Stop Machine 235# 3\" 600# Gate V alve 197# Housing 65# 65 / 8 \" 4 - 12 Hydraulic Line Stop Machine 3\" 600# Line Stop"
    },
    {
      "id": "series-1-hyd-stack-ups-gate-valve-pdf-5",
      "name": "4 - 12 Hydraulic Line Stop Machine 4\" 150# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "4\"",
      "use": "Series 1 hydraulic gate valve stack-up pages.",
      "source": "Series 1 Hyd Stack ups gate valve.pdf",
      "sourcePage": 5,
      "dimensions": [
        "87\"",
        "12\"",
        "9\"",
        "41 / 2 \"",
        "112 1/2\"",
        "4\"",
        "10 7/8\""
      ],
      "weights": [
        "Line Stop Machine 235#",
        "Gate V alve 108#",
        "Housing 69#"
      ],
      "notes": [],
      "text": "87\" 12\" 9\" 41 / 2 \" 112 1/2\" Line Stop Machine 235# 4\" 150# Gate V alve 108# Housing 69# 10 7/8\" 4 - 12 Hydraulic Line Stop Machine 4\" 150# Line Stop"
    },
    {
      "id": "series-1-hyd-stack-ups-gate-valve-pdf-6",
      "name": "4 - 12 Hydraulic Line Stop Machine 4\" 600# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "4\"",
      "use": "Series 1 hydraulic gate valve stack-up pages.",
      "source": "Series 1 Hyd Stack ups gate valve.pdf",
      "sourcePage": 6,
      "dimensions": [
        "87\"",
        "12\"",
        "17\"",
        "53 / 4 \"",
        "121 3/4\"",
        "4\"",
        "10 7/8\""
      ],
      "weights": [
        "Line Stop Machine 235#",
        "Gate V alve 320#",
        "Housing 68#"
      ],
      "notes": [],
      "text": "87\" 12\" 17\" 53 / 4 \" 121 3/4\" Line Stop Machine 235# 4\" 600# Gate V alve 320# Housing 68# 10 7/8\" 4 - 12 Hydraulic Line Stop Machine 4\" 600# Line Stop"
    },
    {
      "id": "series-1-hyd-stack-ups-gate-valve-pdf-7",
      "name": "4 - 12 Hydraulic Line Stop Machine 6\" 150# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "6\"",
      "use": "Series 1 hydraulic gate valve stack-up pages.",
      "source": "Series 1 Hyd Stack ups gate valve.pdf",
      "sourcePage": 7,
      "dimensions": [
        "87\"",
        "15 3/4\"",
        "10 1/2\"",
        "4 15/16\"",
        "118 3/16\"",
        "6\"",
        "14 1/8\""
      ],
      "weights": [
        "Line Stop Machine 235#",
        "Gate V alve 195#",
        "Housing 80#"
      ],
      "notes": [],
      "text": "87\" 15 3/4\" 10 1/2\" 4 15/16\" 118 3/16\" Line Stop Machine 235# 6\" 150# Gate V alve 195# Housing 80# 14 1/8\" 4 - 12 Hydraulic Line Stop Machine 6\" 150# Line Stop"
    },
    {
      "id": "series-1-hyd-stack-ups-gate-valve-pdf-8",
      "name": "4 - 12 Hydraulic Line Stop Machine 6\" 600# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "6\"",
      "use": "Series 1 hydraulic gate valve stack-up pages.",
      "source": "Series 1 Hyd Stack ups gate valve.pdf",
      "sourcePage": 8,
      "dimensions": [
        "87\"",
        "16\"",
        "22\"",
        "6 13/16\"",
        "131 13/16\"",
        "6\"",
        "14 1/8\""
      ],
      "weights": [
        "Line Stop Machine 235#",
        "Gate V alve 720#",
        "Housing 102#"
      ],
      "notes": [],
      "text": "87\" 16\" 22\" 6 13/16\" 131 13/16\" Line Stop Machine 235# 6\" 600# Gate V alve 720# Housing 102# 14 1/8\" 4 - 12 Hydraulic Line Stop Machine 6\" 600# Line Stop"
    },
    {
      "id": "series-1-hyd-stack-ups-gate-valve-pdf-9",
      "name": "4 - 12 Hydraulic Line Stop Machine 8\" 150# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "8\"",
      "use": "Series 1 hydraulic gate valve stack-up pages.",
      "source": "Series 1 Hyd Stack ups gate valve.pdf",
      "sourcePage": 9,
      "dimensions": [
        "87\"",
        "18\"",
        "11 1/2\"",
        "5 11/16\"",
        "122 3/16\"",
        "8\"",
        "16 7/8\""
      ],
      "weights": [
        "Line Stop Machine 235#",
        "Gate V alve 310#",
        "Housing 136#"
      ],
      "notes": [],
      "text": "87\" 18\" 11 1/2\" 5 11/16\" 122 3/16\" Line Stop Machine 235# 8\" 150# Gate V alve 310# Housing 136# 16 7/8\" 4 - 12 Hydraulic Line Stop Machine 8\" 150# Line Stop"
    },
    {
      "id": "series-1-hyd-stack-ups-gate-valve-pdf-10",
      "name": "4 - 12 Hydraulic Line Stop Machine 8\" 600# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "8\"",
      "use": "Series 1 hydraulic gate valve stack-up pages.",
      "source": "Series 1 Hyd Stack ups gate valve.pdf",
      "sourcePage": 10,
      "dimensions": [
        "87\"",
        "19\"",
        "26\"",
        "7 11/16\"",
        "139 11/16\"",
        "8\"",
        "16 7/8\""
      ],
      "weights": [
        "Line Stop Machine 235#",
        "Gate V alve 1070#",
        "Housing 239#"
      ],
      "notes": [],
      "text": "87\" 19\" 26\" 7 11/16\" 139 11/16\" Line Stop Machine 235# 8\" 600# Gate V alve 1070# Housing 239# 16 7/8\" 4 - 12 Hydraulic Line Stop Machine 8\" 600# Line Stop"
    },
    {
      "id": "series-1-hyd-stack-ups-gate-valve-pdf-11",
      "name": "4 - 12 Hydraulic Line Stop Machine 10\" 150# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "10\"",
      "use": "Series 1 hydraulic gate valve stack-up pages.",
      "source": "Series 1 Hyd Stack ups gate valve.pdf",
      "sourcePage": 11,
      "dimensions": [
        "87\"",
        "24\"",
        "13\"",
        "6\"",
        "130\"",
        "10\"",
        "20\""
      ],
      "weights": [
        "Line Stop Machine 235#",
        "Gate V alve 495#",
        "Housing 211#"
      ],
      "notes": [],
      "text": "87\" 24\" 13\" 6\" 130\" Line Stop Machine 235# 10\" 150# Gate V alve 495# Housing 211# 20\" 4 - 12 Hydraulic Line Stop Machine 10\" 150# Line Stop"
    },
    {
      "id": "series-1-hyd-stack-ups-gate-valve-pdf-12",
      "name": "Line Stop Machine",
      "type": "Line Stop Stack-Up",
      "range": "87\", 24\", 31\", 8\" | 600#",
      "use": "Series 1 hydraulic gate valve stack-up pages.",
      "source": "Series 1 Hyd Stack ups gate valve.pdf",
      "sourcePage": 12,
      "dimensions": [
        "87\"",
        "24\"",
        "31\"",
        "8\"",
        "130\"",
        "10\"",
        "20\""
      ],
      "weights": [
        "Line Stop Machine 235#",
        "Gate V alve 1495#",
        "Housing 347#"
      ],
      "notes": [],
      "text": "87\" 24\" 31\" 8\" 130\" Line Stop Machine 235# 10\" 600# Gate V alve 1495# Housing 347# 20\" 4 - 12 Hydraulic Line Stop Machine 10\" 600#L i n e S t o p"
    },
    {
      "id": "series-1-hyd-stack-ups-gate-valve-pdf-13",
      "name": "4 - 12 Hydraulic Line Stop Machine 12\" 150# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "12\"",
      "use": "Series 1 hydraulic gate valve stack-up pages.",
      "source": "Series 1 Hyd Stack ups gate valve.pdf",
      "sourcePage": 13,
      "dimensions": [
        "87\"",
        "26 1/2\"",
        "14\"",
        "65 / 8 \"",
        "134 1/8\"",
        "12\"",
        "22 1/8\""
      ],
      "weights": [
        "Line Stop Machine 235#",
        "Gate V alve 700#",
        "Housing 346#"
      ],
      "notes": [],
      "text": "87\" 26 1/2\" 14\" 65 / 8 \" 134 1/8\" Line Stop Machine 235# 12\" 150# Gate V alve 700# Housing 346# 22 1/8\" 4 - 12 Hydraulic Line Stop Machine 12\" 150# Line Stop"
    },
    {
      "id": "series-1-hyd-stack-ups-gate-valve-pdf-14",
      "name": "4 - 12 Hydraulic Line Stop Machine 12\" 600# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "12\"",
      "use": "Series 1 hydraulic gate valve stack-up pages.",
      "source": "Series 1 Hyd Stack ups gate valve.pdf",
      "sourcePage": 14,
      "dimensions": [
        "87\"",
        "26 1/2\"",
        "33\"",
        "85 / 8 \"",
        "155 1/8\"",
        "12\"",
        "22 1/8\""
      ],
      "weights": [
        "Line Stop Machine 235#",
        "Gate V alve 2265#",
        "Housing 505#"
      ],
      "notes": [],
      "text": "87\" 26 1/2\" 33\" 85 / 8 \" 155 1/8\" Line Stop Machine 235# 12\" 600# Gate V alve 2265# Housing 505# 22 1/8\" 4 - 12 Hydraulic Line Stop Machine 12\" 600# Line Stop"
    },
    {
      "id": "series-1-hyd-stack-ups-stv-pdf-1",
      "name": "3\" -12\" HYDRAULIC LINE STOP MACHINE",
      "type": "Line Stop Stack-Up",
      "range": "3\", 12\"",
      "use": "Series 1 hydraulic STV stack-up pages.",
      "source": "Series 1 Hyd Stack ups stv.pdf",
      "sourcePage": 1,
      "dimensions": [
        "3\"",
        "12\"",
        "72\"",
        "2\"",
        "3/8\""
      ],
      "weights": [],
      "notes": [],
      "text": "3\" -12\" HYDRAULIC LINE STOP MACHINE 72\" Travel-3\" 150# to 12\" 150# and 3\" 600# to 12\" 600# PRESSURE/TEMPERATURE LIMITS Maximum Operating Pressure @ 100 deg F 72\" Travel -----------------1480 psi Maximum Operating Temperature 72\" Travel ---------------- -20 to 180 deg F @ 1376 psi Control Bar Diameter ---------2\" Control Bar Bolt Size ---------- 3/8\" x 3\" Shoulder Bolt"
    },
    {
      "id": "series-1-hyd-stack-ups-stv-pdf-2",
      "name": "Normal Line Stop Range 150# & 600#",
      "type": "Line Stop Stack-Up",
      "range": "72\", 3\", 12\" | 1480 PSI, 1376 PSI",
      "use": "Series 1 hydraulic STV stack-up pages.",
      "source": "Series 1 Hyd Stack ups stv.pdf",
      "sourcePage": 2,
      "dimensions": [
        "72\"",
        "3\"",
        "12\"",
        "4\"",
        "1/2\"",
        "7/8\"",
        "5.276\"",
        "4.725\"",
        "0.275\"",
        "4.770\"",
        "4.350\"",
        "0.210\"",
        "4.270\"",
        "3.850\"",
        "3-1/2\""
      ],
      "weights": [
        "Weight With Out Housing 235 LBS"
      ],
      "notes": [],
      "text": "Function Rating/Operating Dimensions Maximum Operating Pressure 1480 PSI @ 100 deg F Maximum Operating Temperature -20 deg F to 180 deg F @ 1376 PSI Maximum Test Pressure 1480 PSI with 600# Flange Maximum Bar Travel 72\" Normal Line Stop Range 150# & 600# Size Range 3\" - 12\" Attaching Flange O-ring Smooth Face RTJ 4\" 600# Attaching Flange Bolt Size O-ring 1/2\"- 13 x 3-1/2\" RTJ Flat Faced RTJ Flange 7/8\"-9 x 3\" Raced Face RTJ Flange 7/8\"-9 x 3-1/2\" RTJ Gasket Size R 37 O-Ring Size #427 (5.276\" OD x 4.725\" ID 0.275\" Cross Section) #348 (4.770\" OD x 4.350\" ID 0.210\" Cross Section) #344 (4.270\" OD x 3.850\" ID 0.210\" Cross Section) Control Bar Diameter 2\" Control Bar Bolt Size 3/8\" x 3\" Shoulder Bolt Control Bar Bolt Nut Size 5/16\"- 18 Bar Lock Wrench Size 3/8\" Hex Key Weight With Out Housing 235 LBS"
    },
    {
      "id": "series-1-hyd-stack-ups-stv-pdf-3",
      "name": "4 - 12 Hydraulic Line Stop Machine 3\" 150# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "3\"",
      "use": "Series 1 hydraulic STV stack-up pages.",
      "source": "Series 1 Hyd Stack ups stv.pdf",
      "sourcePage": 3,
      "dimensions": [
        "87\"",
        "11\"",
        "3\"",
        "8 1/4\"",
        "106.625\"",
        "4.625\""
      ],
      "weights": [
        "Weight BAValve Type 40#106.625\" 4.625\" Sandwich Type"
      ],
      "notes": [],
      "text": "87\" 11\" A 4\" BLine Stop Machine 235# 3\" 150#Sandwich Type Valve Housing 60#8 1/4\" 4 - 12 Hydraulic Line Stop Machine 3\" 150# Line Stop Weight BAValve Type 40#106.625\" 4.625\" Sandwich Type"
    },
    {
      "id": "series-1-hyd-stack-ups-stv-pdf-4",
      "name": "4 - 12 Hydraulic Line Stop Machine 3\" 600# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "3\"",
      "use": "Series 1 hydraulic STV stack-up pages.",
      "source": "Series 1 Hyd Stack ups stv.pdf",
      "sourcePage": 4,
      "dimensions": [
        "87\"",
        "12\"",
        "4\"",
        "6 5/8\"",
        "3\"",
        "5\"",
        "118\"",
        "7.5\"",
        "11-1/2\"",
        "115-1/2\""
      ],
      "weights": [
        "Weight BAValve"
      ],
      "notes": [],
      "text": "87\" 12\" A 11-1/2\" B Line Stop Machine 235# 4\" 600# Line Stop Equipment and Pipeline Valve Housing 68# 6 5/8\" 4 - 12 Hydraulic Line Stop Machine 3\" 600# Line Stop Weight BAValve Type 200#115-1/2\" 5\" Sandwich Type 530#118\" 7.5\" M&J"
    },
    {
      "id": "series-1-hyd-stack-ups-stv-pdf-5",
      "name": "4 - 12 Hydraulic Line Stop Machine 4\" 150# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "4\"",
      "use": "Series 1 hydraulic STV stack-up pages.",
      "source": "Series 1 Hyd Stack ups stv.pdf",
      "sourcePage": 5,
      "dimensions": [
        "87\"",
        "12\"",
        "4\"",
        "10 7/8\"",
        "108.25\"",
        "5.250\""
      ],
      "weights": [
        "Weight BAValve"
      ],
      "notes": [],
      "text": "87\" 12\" A Line Stop Machine 235# 4\" 150# Gate Valve Housing 69# 10 7/8\" 4 - 12 Hydraulic Line Stop Machine 4\" 150# Line Stop Weight BAValve Type 78#108.25\" 5.250\" Sandwich Type B 4\""
    },
    {
      "id": "series-1-hyd-stack-ups-stv-pdf-6",
      "name": "4 - 12 Hydraulic Line Stop Machine 4\" 600# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "4\"",
      "use": "Series 1 hydraulic STV stack-up pages.",
      "source": "Series 1 Hyd Stack ups stv.pdf",
      "sourcePage": 6,
      "dimensions": [
        "87\"",
        "12\"",
        "3/4\"",
        "4\"",
        "10 7/8\"",
        "5\"",
        "7.5\"",
        "109-3/4\"",
        "112-1/4\""
      ],
      "weights": [
        "Weight BAValve Type 200#109-3/4\" 5\" Sandwich Type 530#112-1/4\" 7.5\" M&J"
      ],
      "notes": [],
      "text": "87\" 12\" A 5 3/4\" BLine Stop Machine 235#4\" 600# Pipeline Valve Housing 68#10 7/8\" 4 - 12 Hydraulic Line Stop Machine 4\" 600# Line Stop Weight BAValve Type 200#109-3/4\" 5\" Sandwich Type 530#112-1/4\" 7.5\" M&J"
    },
    {
      "id": "series-1-hyd-stack-ups-stv-pdf-7",
      "name": "4 - 12 Hydraulic Line Stop Machine 6\" 150# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "6\"",
      "use": "Series 1 hydraulic STV stack-up pages.",
      "source": "Series 1 Hyd Stack ups stv.pdf",
      "sourcePage": 7,
      "dimensions": [
        "87\"",
        "15 3/4\"",
        "15/16\"",
        "6\"",
        "14 1/8\"",
        "113.188\"",
        "5.5\""
      ],
      "weights": [
        "Weight BAValve Type 250#113.188\" 5.5\" Sandwich Type"
      ],
      "notes": [],
      "text": "87\" 15 3/4\" A 4 15/16\" BLine Stop Machine 235# 6\" 150#Gate Valve Housing 80#14 1/8\" 4 - 12 Hydraulic Line Stop Machine 6\" 150# Line Stop Weight BAValve Type 250#113.188\" 5.5\" Sandwich Type"
    },
    {
      "id": "series-1-hyd-stack-ups-stv-pdf-8",
      "name": "4 - 12 Hydraulic Line Stop Machine 6\" 600# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "6\"",
      "use": "Series 1 hydraulic STV stack-up pages.",
      "source": "Series 1 Hyd Stack ups stv.pdf",
      "sourcePage": 8,
      "dimensions": [
        "87\"",
        "16\"",
        "13/16\"",
        "14 1/8\"",
        "6\"",
        "116.313\"",
        "6.5\"",
        "117.313\"",
        "7.5\""
      ],
      "weights": [
        "Weight BAValve Type 450#116.313\" 6.5\" Sandwich Type 915#117.313\" 7.5\" M&J"
      ],
      "notes": [],
      "text": "87\" 16\" A 6 13/16\" BLine Stop Machine 235#Housing 102#14 1/8\" 4 - 12 Hydraulic Line Stop Machine 6\" 600# Line Stop Weight BAValve Type 450#116.313\" 6.5\" Sandwich Type 915#117.313\" 7.5\" M&J"
    },
    {
      "id": "series-1-hyd-stack-ups-stv-pdf-9",
      "name": "4 - 12 Hydraulic Line Stop Machine 8\" 150# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "8\"",
      "use": "Series 1 hydraulic STV stack-up pages.",
      "source": "Series 1 Hyd Stack ups stv.pdf",
      "sourcePage": 9,
      "dimensions": [
        "87\"",
        "18\"",
        "11/16\"",
        "8\"",
        "16 7/8\"",
        "116.438\"",
        "5.750\""
      ],
      "weights": [
        "Weight BAValve Type 280#116.438\" 5.750\" Sandwich Type"
      ],
      "notes": [],
      "text": "87\" 18\" A 5 11/16\" BLine Stop Machine 235# 8\" 150#Gate Valve Housing 136#16 7/8\" 4 - 12 Hydraulic Line Stop Machine 8\" 150# Line Stop Weight BAValve Type 280#116.438\" 5.750\" Sandwich Type"
    },
    {
      "id": "series-1-hyd-stack-ups-stv-pdf-10",
      "name": "4 - 12 Hydraulic Line Stop Machine 8\" 600# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "8\"",
      "use": "Series 1 hydraulic STV stack-up pages.",
      "source": "Series 1 Hyd Stack ups stv.pdf",
      "sourcePage": 10,
      "dimensions": [
        "87\"",
        "19\"",
        "11/16\"",
        "16 7/8\"",
        "8\"",
        "120.813\"",
        "7.125\"",
        "122.188\"",
        "8.5\""
      ],
      "weights": [
        "Weight BAValve Type 630#120.813\" 7.125\" Sandwich Type 1120#122.188\" 8.5\" M&J"
      ],
      "notes": [],
      "text": "87\" 19\" A 7 11/16\" BLine Stop Machine 235#Housing 239#16 7/8\" 4 - 12 Hydraulic Line Stop Machine 8\" 600# Line Stop Weight BAValve Type 630#120.813\" 7.125\" Sandwich Type 1120#122.188\" 8.5\" M&J"
    },
    {
      "id": "series-1-hyd-stack-ups-stv-pdf-11",
      "name": "4 - 12 Hydraulic Line Stop Machine 10\" 150# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "10\"",
      "use": "Series 1 hydraulic STV stack-up pages.",
      "source": "Series 1 Hyd Stack ups stv.pdf",
      "sourcePage": 11,
      "dimensions": [
        "87\"",
        "24\"",
        "10\"",
        "20\"",
        "124\"",
        "7\""
      ],
      "weights": [
        "Weight BAValve Type 300#124\" 7\" Sandwich Type"
      ],
      "notes": [],
      "text": "87\" 24\" A 6\" BLine Stop Machine 235# 10\" 150#Gate Valve Housing 211#20\" 4 - 12 Hydraulic Line Stop Machine 10\" 150# Line Stop Weight BAValve Type 300#124\" 7\" Sandwich Type"
    },
    {
      "id": "series-1-hyd-stack-ups-stv-pdf-12",
      "name": "4 - 12 Hydraulic Line Stop Machine 10\" 600# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "10\"",
      "use": "Series 1 hydraulic STV stack-up pages.",
      "source": "Series 1 Hyd Stack ups stv.pdf",
      "sourcePage": 12,
      "dimensions": [
        "87\"",
        "24\"",
        "20\"",
        "10\"",
        "127\"",
        "8\"",
        "127.5\"",
        "8.5\""
      ],
      "weights": [
        "Weight BAValve Type 1400#127\" 8\" Sandwich Type 1600#127.5\" 8.5\" M&J"
      ],
      "notes": [],
      "text": "87\" 24\" A 8\" BLine Stop Machine 235#Housing 347#20\" 4 - 12 Hydraulic Line Stop Machine 10\" 600# Line Stop Weight BAValve Type 1400#127\" 8\" Sandwich Type 1600#127.5\" 8.5\" M&J"
    },
    {
      "id": "series-1-hyd-stack-ups-stv-pdf-13",
      "name": "4 - 12 Hydraulic Line Stop Machine 12\" 150# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "12\"",
      "use": "Series 1 hydraulic STV stack-up pages.",
      "source": "Series 1 Hyd Stack ups stv.pdf",
      "sourcePage": 13,
      "dimensions": [
        "87\"",
        "26 1/2\"",
        "5/8\"",
        "12\"",
        "22 1/8\"",
        "128.375\"",
        "8.25\""
      ],
      "weights": [
        "Weight BAValve Type 510#128.375\" 8.25\" Sandwich Type"
      ],
      "notes": [],
      "text": "87\" 26 1/2\" A 6 5/8\" BLine Stop Machine 235# 12\" 150#Gate Valve Housing 346#22 1/8\" 4 - 12 Hydraulic Line Stop Machine 12\" 150# Line Stop Weight BAValve Type 510#128.375\" 8.25\" Sandwich Type"
    },
    {
      "id": "series-1-hyd-stack-ups-stv-pdf-14",
      "name": "4 - 12 Hydraulic Line Stop Machine 12\" 600# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "12\"",
      "use": "Series 1 hydraulic STV stack-up pages.",
      "source": "Series 1 Hyd Stack ups stv.pdf",
      "sourcePage": 14,
      "dimensions": [
        "87\"",
        "26 1/2\"",
        "5/8\"",
        "22 1/8\"",
        "12\"",
        "132.063\"",
        "9.938\"",
        "130.625\"",
        "8.5\""
      ],
      "weights": [
        "Weight BAValve Type 1900#132.063\" 9.938\" Sandwich Type 2050#130.625\" 8.5\" M&J"
      ],
      "notes": [],
      "text": "87\" 26 1/2\" A 8 5/8\" BLine Stop Machine 235#Housing 505#22 1/8\" 4 - 12 Hydraulic Line Stop Machine 12\" 600# Line Stop Weight BAValve Type 1900#132.063\" 9.938\" Sandwich Type 2050#130.625\" 8.5\" M&J"
    },
    {
      "id": "series-1-jackscrew-stack-ups-gate-valve-pdf-1",
      "name": "JACKSCREW LINE STOP MACHINE",
      "type": "Line Stop Stack-Up",
      "range": "Packing gland by travel — 48\" at 1000 PSI, 52\" at 900 PSI, 72\" at 500 PSI. Check temperature and gland limits on page 1.",
      "use": "Series 1 jackscrew gate valve stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups gate valve.pdf",
      "sourcePage": 1,
      "dimensions": [
        "48\"",
        "3\"",
        "12\"",
        "6\"",
        "52\"",
        "8\"",
        "72\"",
        "1\"",
        "13/16\"",
        "2\""
      ],
      "weights": [],
      "notes": [],
      "text": "JACKSCREW LINE STOP MACHINE 48\" Travel - 3\" 150# to 12\" 150# and 3\" 600# to 6\" 600# 52\" Travel - 3\" 150# to 12\" 150# and 3\" 600# to 8\" 600# 72\" Travel - 3\" 150# to 12\" 150# and 3\" 600# to 12\" 600# PRESSURE/TEMPERATURE LIMITS WITH PACKING GLAND 48\"----------1000 psi 52\"---------- 900 psi 72\"---------- 500 psi Maximum Operating Temperature 48\" and 52\"---------- -20 to 700 deg F @ 700 psi 72\" -------------------- - -20 to 700 deg F @ 500 psi Control Bar Travel --- Approximately 6 turns to the inch Machine Drive -------- 1\" Female square or 13/16\" socket Control Bar Diameter - 2\" *Using an o-ring gland, the temperature rating is 180 deg F"
    },
    {
      "id": "series-1-jackscrew-stack-ups-gate-valve-pdf-2",
      "name": "Normal Line Stop Range 150# & 600#",
      "type": "Line Stop Stack-Up",
      "range": "48\", 52\", 72\" | 1000 PSI, 900 PSI, 500 PSI, 700 PSI",
      "use": "Series 1 jackscrew gate valve stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups gate valve.pdf",
      "sourcePage": 2,
      "dimensions": [
        "48\"",
        "52\"",
        "72\"",
        "3\"",
        "12\"",
        "4\"",
        "1/2\"",
        "7/8\"",
        "5.276\"",
        "4.725\"",
        "0.275\"",
        "4.770\"",
        "4.350\"",
        "0.210\"",
        "3-1/2\""
      ],
      "weights": [
        "Weight With Out Housing 70 LBS, 85 LBS, 95 LBS"
      ],
      "notes": [],
      "text": "Function Rating/Operating Dimensions Maximum Operating Pressure 48\" 1000 PSI @ 100 deg F 52\" 900 PSI @ 100 deg F 72\" 500 PSI @ 100 deg F Maximum Operating Temperature 48\" and 52\" -20 deg F to 700 deg F @ 700 PSI 72\" -20 deg F to 700 deg F @ 500 PSI Maximum Test Pressure 1000 PSI with 600# Flange Maximum Bar Travel 48\", 52\" 72\" Normal Line Stop Range 150# & 600# Size Range 3\" - 12\" Attaching Flange O-ring Smooth Face RTJ 4\" 600# Attaching Flange Bolt Size O-ring 1/2\"- 13 x 3-1/2\" RTJ Flat Faced RTJ Flange 7/8\"-9 x 3\" Raced Face RTJ Flange 7/8\"-9 x 3-1/2\" RTJ Gasket Size R 37 O-Ring Size #427 (5.276\" OD x 4.725\" ID 0.275\" Cross Section) #348 (4.770\" OD x 4.350\" ID 0.210\" Cross Section) #344 (4.270\" OD x 3.850\" ID 0.210\" Cross Section) Control Bar Diameter 2\" Control Bar Bolt Size 3/8\" x 3\" Shoulder Bolt Control Bar Bolt Nut Size 5/16\"- 18 Bar Lock Wrench Size 3/8\" Hex Key Weight With Out Housing 70 LBS, 85 LBS, 95 LBS"
    },
    {
      "id": "series-1-jackscrew-stack-ups-gate-valve-pdf-3",
      "name": "LINE STOP VALVE",
      "type": "Line Stop Stack-Up",
      "range": "7\", 4\", 8\", 11\"",
      "use": "Series 1 jackscrew gate valve stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups gate valve.pdf",
      "sourcePage": 3,
      "dimensions": [
        "7\"",
        "4\"",
        "8\"",
        "11\"",
        "62\"",
        "3\"",
        "48\""
      ],
      "weights": [
        "WEIGHT ~ 80 LBS",
        "WEIGHT ~ 70 LBS",
        "WEIGHT ~ 72 LBS",
        "WEIGHT ~ 25 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "7\" 4\" 8\" 11\" 62\" HOUSING/HEAD WEIGHT ~ 80 LBS 3\" 150# LINE STOP 48\" JACKSCREW LINE STOP MACHINE WEIGHT ~ 70 LBS LINE STOP VALVE WEIGHT ~ 72 LBS LINE STOP FITTING WEIGHT ~ 25 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "series-1-jackscrew-stack-ups-gate-valve-pdf-4",
      "name": "LINE STOP VALVE",
      "type": "Line Stop Stack-Up",
      "range": "7\", 4\", 8\", 11\"",
      "use": "Series 1 jackscrew gate valve stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups gate valve.pdf",
      "sourcePage": 4,
      "dimensions": [
        "7\"",
        "4\"",
        "8\"",
        "11\"",
        "66\"",
        "3\"",
        "52\""
      ],
      "weights": [
        "WEIGHT ~ 80 LBS",
        "WEIGHT ~ 85 LBS",
        "WEIGHT ~ 72 LBS",
        "WEIGHT ~ 25 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "7\" 4\" 8\" 11\" 66\" HOUSING/HEAD WEIGHT ~ 80 LBS 3\" 150# LINE STOP 52\" JACKSCREW LINE STOP MACHINE WEIGHT ~ 85 LBS LINE STOP VALVE WEIGHT ~ 72 LBS LINE STOP FITTING WEIGHT ~ 25 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "series-1-jackscrew-stack-ups-gate-valve-pdf-5",
      "name": "LINE STOP VALVE",
      "type": "Line Stop Stack-Up",
      "range": "7\", 4\", 8\", 11\"",
      "use": "Series 1 jackscrew gate valve stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups gate valve.pdf",
      "sourcePage": 5,
      "dimensions": [
        "7\"",
        "4\"",
        "8\"",
        "11\"",
        "90\"",
        "3\"",
        "72\""
      ],
      "weights": [
        "WEIGHT ~ 80 LBS",
        "WEIGHT ~ 95 LBS",
        "WEIGHT ~ 72 LBS",
        "WEIGHT ~ 25 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "7\" 4\" 8\" 11\" 90\" HOUSING/HEAD WEIGHT ~ 80 LBS 3\" 150# LINE STOP 72\" JACKSCREW LINE STOP MACHINE WEIGHT ~ 95 LBS LINE STOP VALVE WEIGHT ~ 72 LBS LINE STOP FITTING WEIGHT ~ 25 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "series-1-jackscrew-stack-ups-gate-valve-pdf-6",
      "name": "LINE STOP VALVE",
      "type": "Line Stop Stack-Up",
      "range": "11\", 62\", 13\", 9\"",
      "use": "Series 1 jackscrew gate valve stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups gate valve.pdf",
      "sourcePage": 6,
      "dimensions": [
        "11\"",
        "62\"",
        "13\"",
        "9\"",
        "4\"",
        "48\""
      ],
      "weights": [
        "WEIGHT ~ 85 LBS",
        "WEIGHT ~ 70 LBS",
        "WEIGHT ~ 110 LBS",
        "WEIGHT ~ 40 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "11\" 62\" 13\" 9\" 4\" HOUSING/HEAD WEIGHT ~ 85 LBS 4\" 150# LINE STOP 48\" JACKSCREW LINE STOP MACHINE WEIGHT ~ 70 LBS LINE STOP VALVE WEIGHT ~ 110 LBS LINE STOP FITTING WEIGHT ~ 40 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "series-1-jackscrew-stack-ups-gate-valve-pdf-7",
      "name": "LINE STOP VALVE",
      "type": "Line Stop Stack-Up",
      "range": "11\", 66\", 13\", 9\"",
      "use": "Series 1 jackscrew gate valve stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups gate valve.pdf",
      "sourcePage": 7,
      "dimensions": [
        "11\"",
        "66\"",
        "13\"",
        "9\"",
        "4\"",
        "52\""
      ],
      "weights": [
        "WEIGHT ~ 85 LBS",
        "WEIGHT ~ 110 LBS",
        "WEIGHT ~ 40 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "11\" 66\" 13\" 9\" 4\" HOUSING/HEAD WEIGHT ~ 85 LBS 4\" 150# LINE STOP 52\" JACKSCREW LINE STOP MACHINE WEIGHT ~ 85 LBS LINE STOP VALVE WEIGHT ~ 110 LBS LINE STOP FITTING WEIGHT ~ 40 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "series-1-jackscrew-stack-ups-gate-valve-pdf-8",
      "name": "LINE STOP VALVE",
      "type": "Line Stop Stack-Up",
      "range": "11\", 90\", 13\", 9\"",
      "use": "Series 1 jackscrew gate valve stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups gate valve.pdf",
      "sourcePage": 8,
      "dimensions": [
        "11\"",
        "90\"",
        "13\"",
        "9\"",
        "4\"",
        "72\""
      ],
      "weights": [
        "WEIGHT ~ 85 LBS",
        "WEIGHT ~ 95 LBS",
        "WEIGHT ~ 110 LBS",
        "WEIGHT ~ 40 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "11\" 90\" 13\" 9\" 4\" HOUSING/HEAD WEIGHT ~ 85 LBS 4\" 150# LINE STOP 72\" JACKSCREW LINE STOP MACHINE WEIGHT ~ 95 LBS LINE STOP VALVE WEIGHT ~ 110 LBS LINE STOP FITTING WEIGHT ~ 40 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "series-1-jackscrew-stack-ups-gate-valve-pdf-9",
      "name": "LINE STOP VALVE",
      "type": "Line Stop Stack-Up",
      "range": "11\", 17\", 62\", 14\"",
      "use": "Series 1 jackscrew gate valve stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups gate valve.pdf",
      "sourcePage": 9,
      "dimensions": [
        "11\"",
        "17\"",
        "62\"",
        "14\"",
        "5\"",
        "6\"",
        "48\""
      ],
      "weights": [
        "WEIGHT ~ 85 LBS",
        "WEIGHT ~ 70 LBS",
        "WEIGHT ~ 195 LBS",
        "WEIGHT ~ 125 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "11\" 17\" 62\" 14\" 5\" HOUSING/HEAD WEIGHT ~ 85 LBS 6\" 150# LINE STOP 48\" JACKSCREW LINE STOP MACHINE WEIGHT ~ 70 LBS LINE STOP VALVE WEIGHT ~ 195 LBS LINE STOP FITTING WEIGHT ~ 125 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "series-1-jackscrew-stack-ups-gate-valve-pdf-10",
      "name": "LINE STOP VALVE",
      "type": "Line Stop Stack-Up",
      "range": "11\", 17\", 66\", 14\"",
      "use": "Series 1 jackscrew gate valve stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups gate valve.pdf",
      "sourcePage": 10,
      "dimensions": [
        "11\"",
        "17\"",
        "66\"",
        "14\"",
        "5\"",
        "6\"",
        "52\""
      ],
      "weights": [
        "WEIGHT ~ 85 LBS",
        "WEIGHT ~ 195 LBS",
        "WEIGHT ~ 125 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "11\" 17\" 66\" 14\" 5\" HOUSING/HEAD WEIGHT ~ 85 LBS 6\" 150# LINE STOP 52\" JACKSCREW LINE STOP MACHINE WEIGHT ~ 85 LBS LINE STOP VALVE WEIGHT ~ 195 LBS LINE STOP FITTING WEIGHT ~ 125 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "series-1-jackscrew-stack-ups-gate-valve-pdf-11",
      "name": "LINE STOP VALVE",
      "type": "Line Stop Stack-Up",
      "range": "11\", 17\", 90\", 14\"",
      "use": "Series 1 jackscrew gate valve stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups gate valve.pdf",
      "sourcePage": 11,
      "dimensions": [
        "11\"",
        "17\"",
        "90\"",
        "14\"",
        "5\"",
        "6\"",
        "72\""
      ],
      "weights": [
        "WEIGHT ~ 85 LBS",
        "WEIGHT ~ 95 LBS",
        "WEIGHT ~ 195 LBS",
        "WEIGHT ~ 125 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "11\" 17\" 90\" 14\" 5\" HOUSING/HEAD WEIGHT ~ 85 LBS 6\" 150# LINE STOP 72\" JACKSCREW LINE STOP MACHINE WEIGHT ~ 95 LBS LINE STOP VALVE WEIGHT ~ 195 LBS LINE STOP FITTING WEIGHT ~ 125 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "series-1-jackscrew-stack-ups-gate-valve-pdf-12",
      "name": "LINE STOP VALVE",
      "type": "Line Stop Stack-Up",
      "range": "17\", 6\", 12\", 22\"",
      "use": "Series 1 jackscrew gate valve stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups gate valve.pdf",
      "sourcePage": 12,
      "dimensions": [
        "17\"",
        "6\"",
        "12\"",
        "22\"",
        "62\"",
        "8\"",
        "48\""
      ],
      "weights": [
        "WEIGHT ~ 135 LBS",
        "WEIGHT ~ 70 LBS",
        "WEIGHT ~ 310 LBS",
        "WEIGHT ~ 125 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "17\" 6\" 12\" 22\" 62\" HOUSING/HEAD WEIGHT ~ 135 LBS 8\" 150# LINE STOP 48\" JACKSCREW LINE STOP MACHINE WEIGHT ~ 70 LBS LINE STOP VALVE WEIGHT ~ 310 LBS LINE STOP FITTING WEIGHT ~ 125 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "series-1-jackscrew-stack-ups-gate-valve-pdf-13",
      "name": "LINE STOP VALVE",
      "type": "Line Stop Stack-Up",
      "range": "17\", 6\", 12\", 22\"",
      "use": "Series 1 jackscrew gate valve stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups gate valve.pdf",
      "sourcePage": 13,
      "dimensions": [
        "17\"",
        "6\"",
        "12\"",
        "22\"",
        "66\"",
        "8\"",
        "52\""
      ],
      "weights": [
        "WEIGHT ~ 135 LBS",
        "WEIGHT ~ 85 LBS",
        "WEIGHT ~ 310 LBS",
        "WEIGHT ~ 125 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "17\" 6\" 12\" 22\" 66\" HOUSING/HEAD WEIGHT ~ 135 LBS 8\" 150# LINE STOP 52\" JACKSCREW LINE STOP MACHINE WEIGHT ~ 85 LBS LINE STOP VALVE WEIGHT ~ 310 LBS LINE STOP FITTING WEIGHT ~ 125 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "series-1-jackscrew-stack-ups-gate-valve-pdf-14",
      "name": "LINE STOP VALVE",
      "type": "Line Stop Stack-Up",
      "range": "17\", 6\", 12\", 22\"",
      "use": "Series 1 jackscrew gate valve stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups gate valve.pdf",
      "sourcePage": 14,
      "dimensions": [
        "17\"",
        "6\"",
        "12\"",
        "22\"",
        "90\"",
        "8\"",
        "72\""
      ],
      "weights": [
        "WEIGHT ~ 135 LBS",
        "WEIGHT ~ 95 LBS",
        "WEIGHT ~ 310 LBS",
        "WEIGHT ~ 125 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "17\" 6\" 12\" 22\" 90\" HOUSING/HEAD WEIGHT ~ 135 LBS 8\" 150# LINE STOP 72\" JACKSCREW LINE STOP MACHINE WEIGHT ~ 95 LBS LINE STOP VALVE WEIGHT ~ 310 LBS LINE STOP FITTING WEIGHT ~ 125 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "series-1-jackscrew-stack-ups-gate-valve-pdf-15",
      "name": "LINE STOP VALVE",
      "type": "Line Stop Stack-Up",
      "range": "20\", 6\", 13\", 62\"",
      "use": "Series 1 jackscrew gate valve stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups gate valve.pdf",
      "sourcePage": 15,
      "dimensions": [
        "20\"",
        "6\"",
        "13\"",
        "62\"",
        "25\"",
        "10\"",
        "48\""
      ],
      "weights": [
        "WEIGHT ~ 215 LBS",
        "WEIGHT ~ 70 LBS",
        "WEIGHT ~ 495 LBS",
        "WEIGHT ~ 180 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "20\" 6\" 13\" 62\" 25\" HOUSING/HEAD WEIGHT ~ 215 LBS 10\" 150# LINE STOP 48\" JACKSCREW LINE STOP MACHINE WEIGHT ~ 70 LBS LINE STOP VALVE WEIGHT ~ 495 LBS LINE STOP FITTING WEIGHT ~ 180 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "series-1-jackscrew-stack-ups-gate-valve-pdf-16",
      "name": "LINE STOP VALVE",
      "type": "Line Stop Stack-Up",
      "range": "20\", 6\", 13\", 66\"",
      "use": "Series 1 jackscrew gate valve stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups gate valve.pdf",
      "sourcePage": 16,
      "dimensions": [
        "20\"",
        "6\"",
        "13\"",
        "66\"",
        "25\"",
        "10\"",
        "52\""
      ],
      "weights": [
        "WEIGHT ~ 215 LBS",
        "WEIGHT ~ 85 LBS",
        "WEIGHT ~ 495 LBS",
        "WEIGHT ~ 180 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "20\" 6\" 13\" 66\" 25\" HOUSING/HEAD WEIGHT ~ 215 LBS 10\" 150# LINE STOP 52\" JACKSCREW LINE STOP MACHINE WEIGHT ~ 85 LBS LINE STOP VALVE WEIGHT ~ 495 LBS LINE STOP FITTING WEIGHT ~ 180 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "series-1-jackscrew-stack-ups-gate-valve-pdf-17",
      "name": "LINE STOP VALVE",
      "type": "Line Stop Stack-Up",
      "range": "20\", 6\", 13\", 90\"",
      "use": "Series 1 jackscrew gate valve stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups gate valve.pdf",
      "sourcePage": 17,
      "dimensions": [
        "20\"",
        "6\"",
        "13\"",
        "90\"",
        "25\"",
        "10\"",
        "72\""
      ],
      "weights": [
        "WEIGHT ~ 215 LBS",
        "WEIGHT ~ 95 LBS",
        "WEIGHT ~ 495 LBS",
        "WEIGHT ~ 180 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "20\" 6\" 13\" 90\" 25\" HOUSING/HEAD WEIGHT ~ 215 LBS 10\" 150# LINE STOP 72\" JACKSCREW LINE STOP MACHINE WEIGHT ~ 95 LBS LINE STOP VALVE WEIGHT ~ 495 LBS LINE STOP FITTING WEIGHT ~ 180 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "series-1-jackscrew-stack-ups-gate-valve-pdf-18",
      "name": "LINE STOP VALVE",
      "type": "Line Stop Stack-Up",
      "range": "22\", 6\", 14\", 27\"",
      "use": "Series 1 jackscrew gate valve stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups gate valve.pdf",
      "sourcePage": 18,
      "dimensions": [
        "22\"",
        "6\"",
        "14\"",
        "27\"",
        "62\"",
        "12\"",
        "48\""
      ],
      "weights": [
        "WEIGHT ~ 350 LBS",
        "WEIGHT ~ 70 LBS",
        "WEIGHT ~ 700 LBS",
        "WEIGHT ~ 245 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "22\" 6\" 14\" 27\" 62\" HOUSING/HEAD WEIGHT ~ 350 LBS 12\" 150# LINE STOP 48\" JACKSCREW LINE STOP MACHINE WEIGHT ~ 70 LBS LINE STOP VALVE WEIGHT ~ 700 LBS LINE STOP FITTING WEIGHT ~ 245 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "series-1-jackscrew-stack-ups-gate-valve-pdf-19",
      "name": "LINE STOP VALVE",
      "type": "Line Stop Stack-Up",
      "range": "22\", 6\", 14\", 27\"",
      "use": "Series 1 jackscrew gate valve stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups gate valve.pdf",
      "sourcePage": 19,
      "dimensions": [
        "22\"",
        "6\"",
        "14\"",
        "27\"",
        "66\"",
        "12\"",
        "52\""
      ],
      "weights": [
        "WEIGHT ~ 350 LBS",
        "WEIGHT ~ 85 LBS",
        "WEIGHT ~ 700 LBS",
        "WEIGHT ~ 245 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "22\" 6\" 14\" 27\" 66\" HOUSING/HEAD WEIGHT ~ 350 LBS 12\" 150# LINE STOP 52\" JACKSCREW LINE STOP MACHINE WEIGHT ~ 85 LBS LINE STOP VALVE WEIGHT ~ 700 LBS LINE STOP FITTING WEIGHT ~ 245 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "series-1-jackscrew-stack-ups-gate-valve-pdf-20",
      "name": "LINE STOP VALVE",
      "type": "Line Stop Stack-Up",
      "range": "22\", 6\", 14\", 27\"",
      "use": "Series 1 jackscrew gate valve stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups gate valve.pdf",
      "sourcePage": 20,
      "dimensions": [
        "22\"",
        "6\"",
        "14\"",
        "27\"",
        "90\"",
        "12\"",
        "72\""
      ],
      "weights": [
        "WEIGHT ~ 350 LBS",
        "WEIGHT ~ 95 LBS",
        "WEIGHT ~ 700 LBS",
        "WEIGHT ~ 245 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "22\" 6\" 14\" 27\" 90\" HOUSING/HEAD WEIGHT ~ 350 LBS 12\" 150# LINE STOP 72\" JACKSCREW LINE STOP MACHINE WEIGHT ~ 95 LBS LINE STOP VALVE WEIGHT ~ 700 LBS LINE STOP FITTING WEIGHT ~ 245 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "series-1-jackscrew-stack-ups-gate-valve-pdf-21",
      "name": "LINE STOP VALVE",
      "type": "Line Stop Stack-Up",
      "range": "62\", 11\", 14\", 5\"",
      "use": "Series 1 jackscrew gate valve stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups gate valve.pdf",
      "sourcePage": 21,
      "dimensions": [
        "62\"",
        "11\"",
        "14\"",
        "5\"",
        "7\"",
        "3\"",
        "48\""
      ],
      "weights": [
        "WEIGHT ~ 90 LBS",
        "WEIGHT ~ 70 LBS",
        "WEIGHT ~ 200 LBS",
        "WEIGHT ~ 50 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "62\" 11\" 14\" 5\" 7\" HOUSING/HEAD WEIGHT ~ 90 LBS 3\" 600# LINE STOP 48\" JACKSCREW LINE STOP MACHINE WEIGHT ~ 70 LBS LINE STOP VALVE WEIGHT ~ 200 LBS LINE STOP FITTING WEIGHT ~ 50 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "series-1-jackscrew-stack-ups-gate-valve-pdf-22",
      "name": "LINE STOP VALVE",
      "type": "Line Stop Stack-Up",
      "range": "66\", 11\", 14\", 5\"",
      "use": "Series 1 jackscrew gate valve stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups gate valve.pdf",
      "sourcePage": 22,
      "dimensions": [
        "66\"",
        "11\"",
        "14\"",
        "5\"",
        "7\"",
        "3\"",
        "52\""
      ],
      "weights": [
        "WEIGHT ~ 80 LBS",
        "WEIGHT ~ 85 LBS",
        "WEIGHT ~ 200 LBS",
        "WEIGHT ~ 30 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "66\" 11\" 14\" 5\" 7\" HOUSING/HEAD WEIGHT ~ 80 LBS 3\" 600# LINE STOP 52\" JACKSCREW LINE STOP MACHINE WEIGHT ~ 85 LBS LINE STOP VALVE WEIGHT ~ 200 LBS LINE STOP FITTING WEIGHT ~ 30 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "series-1-jackscrew-stack-ups-gate-valve-pdf-23",
      "name": "LINE STOP VALVE",
      "type": "Line Stop Stack-Up",
      "range": "90\", 11\", 14\", 5\"",
      "use": "Series 1 jackscrew gate valve stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups gate valve.pdf",
      "sourcePage": 23,
      "dimensions": [
        "90\"",
        "11\"",
        "14\"",
        "5\"",
        "7\"",
        "3\"",
        "72\""
      ],
      "weights": [
        "WEIGHT ~ 80 LBS",
        "WEIGHT ~ 95 LBS",
        "WEIGHT ~ 200 LBS",
        "WEIGHT ~ 30 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "90\" 11\" 14\" 5\" 7\" HOUSING/HEAD WEIGHT ~ 80 LBS 3\" 600# LINE STOP 72\" JACKSCREW LINE STOP MACHINE WEIGHT ~ 95 LBS LINE STOP VALVE WEIGHT ~ 200 LBS LINE STOP FITTING WEIGHT ~ 30 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "series-1-jackscrew-stack-ups-gate-valve-pdf-24",
      "name": "LINE STOP VALVE",
      "type": "Line Stop Stack-Up",
      "range": "62\", 13\", 17\", 6\"",
      "use": "Series 1 jackscrew gate valve stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups gate valve.pdf",
      "sourcePage": 24,
      "dimensions": [
        "62\"",
        "13\"",
        "17\"",
        "6\"",
        "11\"",
        "4\"",
        "48\""
      ],
      "weights": [
        "WEIGHT ~ 95 LBS",
        "WEIGHT ~ 70 LBS",
        "WEIGHT ~ 320 LBS",
        "WEIGHT ~ 60 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "62\" 13\" 17\" 6\" 11\" HOUSING/HEAD WEIGHT ~ 95 LBS 4\" 600# LINE STOP 48\" JACKSCREW LINE STOP MACHINE WEIGHT ~ 70 LBS LINE STOP VALVE WEIGHT ~ 320 LBS LINE STOP FITTING WEIGHT ~ 60 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "series-1-jackscrew-stack-ups-gate-valve-pdf-25",
      "name": "LINE STOP VALVE",
      "type": "Line Stop Stack-Up",
      "range": "66\", 13\", 17\", 6\"",
      "use": "Series 1 jackscrew gate valve stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups gate valve.pdf",
      "sourcePage": 25,
      "dimensions": [
        "66\"",
        "13\"",
        "17\"",
        "6\"",
        "11\"",
        "4\"",
        "52\""
      ],
      "weights": [
        "WEIGHT ~ 90 LBS",
        "WEIGHT ~ 85 LBS",
        "WEIGHT ~ 320 LBS",
        "WEIGHT ~ 60 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "66\" 13\" 17\" 6\" 11\" HOUSING/HEAD WEIGHT ~ 90 LBS 4\" 600# LINE STOP 52\" JACKSCREW LINE STOP MACHINE WEIGHT ~ 85 LBS LINE STOP VALVE WEIGHT ~ 320 LBS LINE STOP FITTING WEIGHT ~ 60 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "series-1-jackscrew-stack-ups-gate-valve-pdf-26",
      "name": "LINE STOP VALVE",
      "type": "Line Stop Stack-Up",
      "range": "90\", 13\", 17\", 6\"",
      "use": "Series 1 jackscrew gate valve stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups gate valve.pdf",
      "sourcePage": 26,
      "dimensions": [
        "90\"",
        "13\"",
        "17\"",
        "6\"",
        "11\"",
        "4\"",
        "72\""
      ],
      "weights": [
        "WEIGHT ~ 90 LBS",
        "WEIGHT ~ 95 LBS",
        "WEIGHT ~ 320 LBS",
        "WEIGHT ~ 60 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "90\" 13\" 17\" 6\" 11\" HOUSING/HEAD WEIGHT ~ 90 LBS 4\" 600# LINE STOP 72\" JACKSCREW LINE STOP MACHINE WEIGHT ~ 95 LBS LINE STOP VALVE WEIGHT ~ 320 LBS LINE STOP FITTING WEIGHT ~ 60 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "series-1-jackscrew-stack-ups-gate-valve-pdf-27",
      "name": "LINE STOP VALVE",
      "type": "Line Stop Stack-Up",
      "range": "62\", 17\", 22\", 6\"",
      "use": "Series 1 jackscrew gate valve stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups gate valve.pdf",
      "sourcePage": 27,
      "dimensions": [
        "62\"",
        "17\"",
        "22\"",
        "6\"",
        "14\"",
        "48\""
      ],
      "weights": [
        "WEIGHT ~ 105 LBS",
        "WEIGHT ~ 70 LBS",
        "WEIGHT ~ 720 LBS",
        "WEIGHT ~ 130 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "62\" 17\" 22\" 6\" 14\" HOUSING/HEAD WEIGHT ~ 105 LBS 6\" 600# LINE STOP 48\" JACKSCREW LINE STOP MACHINE WEIGHT ~ 70 LBS LINE STOP VALVE WEIGHT ~ 720 LBS LINE STOP FITTING WEIGHT ~ 130 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "series-1-jackscrew-stack-ups-gate-valve-pdf-28",
      "name": "LINE STOP VALVE",
      "type": "Line Stop Stack-Up",
      "range": "66\", 17\", 22\", 6\"",
      "use": "Series 1 jackscrew gate valve stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups gate valve.pdf",
      "sourcePage": 28,
      "dimensions": [
        "66\"",
        "17\"",
        "22\"",
        "6\"",
        "14\"",
        "52\""
      ],
      "weights": [
        "WEIGHT ~ 105 LBS",
        "WEIGHT ~ 85 LBS",
        "WEIGHT ~ 720 LBS",
        "WEIGHT ~ 130 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "66\" 17\" 22\" 6\" 14\" HOUSING/HEAD WEIGHT ~ 105 LBS 6\" 600# LINE STOP 52\" JACKSCREW LINE STOP MACHINE WEIGHT ~ 85 LBS LINE STOP VALVE WEIGHT ~ 720 LBS LINE STOP FITTING WEIGHT ~ 130 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "series-1-jackscrew-stack-ups-gate-valve-pdf-29",
      "name": "LINE STOP VALVE",
      "type": "Line Stop Stack-Up",
      "range": "90\", 17\", 22\", 6\"",
      "use": "Series 1 jackscrew gate valve stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups gate valve.pdf",
      "sourcePage": 29,
      "dimensions": [
        "90\"",
        "17\"",
        "22\"",
        "6\"",
        "14\"",
        "72\""
      ],
      "weights": [
        "WEIGHT ~ 105 LBS",
        "WEIGHT ~ 95 LBS",
        "WEIGHT ~ 720 LBS",
        "WEIGHT ~ 130 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "90\" 17\" 22\" 6\" 14\" HOUSING/HEAD WEIGHT ~ 105 LBS 6\" 600# LINE STOP 72\" JACKSCREW LINE STOP MACHINE WEIGHT ~ 95 LBS LINE STOP VALVE WEIGHT ~ 720 LBS LINE STOP FITTING WEIGHT ~ 130 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "series-1-jackscrew-stack-ups-gate-valve-pdf-30",
      "name": "LINE STOP VALVE",
      "type": "Line Stop Stack-Up",
      "range": "66\", 22\", 26\", 7\"",
      "use": "Series 1 jackscrew gate valve stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups gate valve.pdf",
      "sourcePage": 30,
      "dimensions": [
        "66\"",
        "22\"",
        "26\"",
        "7\"",
        "17\"",
        "8\"",
        "52\""
      ],
      "weights": [
        "WEIGHT ~ 240 LBS",
        "WEIGHT ~ 85 LBS",
        "WEIGHT ~ 1070 LBS",
        "WEIGHT ~ 217 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "66\" 22\" 26\" 7\" 17\" HOUSING/HEAD WEIGHT ~ 240 LBS 8\" 600# LINE STOP 52\" JACKSCREW LINE STOP MACHINE WEIGHT ~ 85 LBS LINE STOP VALVE WEIGHT ~ 1070 LBS LINE STOP FITTING WEIGHT ~ 217 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "series-1-jackscrew-stack-ups-gate-valve-pdf-31",
      "name": "LINE STOP VALVE",
      "type": "Line Stop Stack-Up",
      "range": "90\", 22\", 26\", 7\"",
      "use": "Series 1 jackscrew gate valve stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups gate valve.pdf",
      "sourcePage": 31,
      "dimensions": [
        "90\"",
        "22\"",
        "26\"",
        "7\"",
        "17\"",
        "8\"",
        "72\""
      ],
      "weights": [
        "WEIGHT ~ 240 LBS",
        "WEIGHT ~ 95 LBS",
        "WEIGHT ~ 1070 LBS",
        "WEIGHT ~ 217 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "90\" 22\" 26\" 7\" 17\" HOUSING/HEAD WEIGHT ~ 240 LBS 8\" 600# LINE STOP 72\" JACKSCREW LINE STOP MACHINE WEIGHT ~ 95 LBS LINE STOP VALVE WEIGHT ~ 1070 LBS LINE STOP FITTING WEIGHT ~ 217 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "series-1-jackscrew-stack-ups-gate-valve-pdf-32",
      "name": "LINE STOP VALVE",
      "type": "Line Stop Stack-Up",
      "range": "90\", 25\", 31\", 8\"",
      "use": "Series 1 jackscrew gate valve stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups gate valve.pdf",
      "sourcePage": 32,
      "dimensions": [
        "90\"",
        "25\"",
        "31\"",
        "8\"",
        "20\"",
        "10\"",
        "72\""
      ],
      "weights": [
        "WEIGHT ~ 364 LBS",
        "WEIGHT ~ 95 LBS",
        "WEIGHT ~ 1780 LBS",
        "WEIGHT ~ 340 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "90\" 25\" 31\" 8\" 20\" HOUSING/HEAD WEIGHT ~ 364 LBS 10\" 600# LINE STOP 72\" JACKSCREW LINE STOP MACHINE WEIGHT ~ 95 LBS LINE STOP VALVE WEIGHT ~ 1780 LBS LINE STOP FITTING WEIGHT ~ 340 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "series-1-jackscrew-stack-ups-gate-valve-pdf-33",
      "name": "LINE STOP VALVE",
      "type": "Line Stop Stack-Up",
      "range": "90\", 28\", 33\", 8\"",
      "use": "Series 1 jackscrew gate valve stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups gate valve.pdf",
      "sourcePage": 33,
      "dimensions": [
        "90\"",
        "28\"",
        "33\"",
        "8\"",
        "22\"",
        "12\"",
        "72\""
      ],
      "weights": [
        "WEIGHT ~ 505 LBS",
        "WEIGHT ~ 95 LBS",
        "WEIGHT ~ 2265 LBS",
        "WEIGHT ~ 525 LBS"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY",
        "MUST BE VERIFIED BEFORE THE START",
        "NOTE: ALL WEIGHTS AND"
      ],
      "text": "90\" 28\" 33\" 8\" 22\" HOUSING/HEAD WEIGHT ~ 505 LBS 12\" 600# LINE STOP 72\" JACKSCREW LINE STOP MACHINE WEIGHT ~ 95 LBS LINE STOP VALVE WEIGHT ~ 2265 LBS LINE STOP FITTING WEIGHT ~ 525 LBS NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    },
    {
      "id": "series-1-jackscrew-stack-ups-stv-pdf-1",
      "name": "JACKSCREW LINE STOP MACHINE 48\" Travel - 3\" 150# to 12\" 150# and 3\" 600# to 6\" 600#52\" Travel...",
      "type": "Line Stop Stack-Up",
      "range": "48\", 3\", 12\", 6\" | 600#",
      "use": "Series 1 jackscrew STV stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups stv.pdf",
      "sourcePage": 1,
      "dimensions": [
        "3\"",
        "12\"",
        "6\"",
        "52\"",
        "8\"",
        "72\"",
        "1\"",
        "13/16\"",
        "2\""
      ],
      "weights": [],
      "notes": [],
      "text": "JACKSCREW LINE STOP MACHINE 48\" Travel - 3\" 150# to 12\" 150# and 3\" 600# to 6\" 600#52\" Travel - 3\" 150# to 12\" 150# and 3\" 600# to 8\" 600#72\" Travel - 3\" 150# to 12\" 150# and 3\" 600# to 12\" 600#PRESSURE/TEMPERATURE LIMITS WITH PACKING GLAND 48\"----------1000 psi 52\"---------- 900 psi 72\"---------- 500 psi Maximum Operating Temperature 48\" and 52\"---------- -20 to 700 deg F @ 700 psi 72\" -------------------- - -20 to 700 deg F @ 500 psi Control Bar Travel --- Approximately 6 turns to the inch Machine Drive -------- 1\" Female square or 13/16\" socket Control Bar Diameter - 2\"*Using an o-ring gland, the temperature rating is 180 deg F"
    },
    {
      "id": "series-1-jackscrew-stack-ups-stv-pdf-2",
      "name": "Rating/Operating Dimensions Function 48\" 1000 PSI @ 100 deg F 52\" 900 PSI @ 100 deg F 72\" 500 PSI...",
      "type": "Line Stop Stack-Up",
      "range": "1000 PSI, 900 PSI, 500 PSI",
      "use": "Series 1 jackscrew STV stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups stv.pdf",
      "sourcePage": 2,
      "dimensions": [
        "52\"",
        "72\"",
        "12\"",
        "2\"",
        "1/2\"",
        "8\"",
        "3\"",
        "5.276\"",
        "4.725\"",
        "0.275\"",
        "4.770\"",
        "4.350\"",
        "0.210\"",
        "4.270\"",
        "3-1/2\""
      ],
      "weights": [
        "imum Operating Temperature 1000 PSI with 600#",
        "70 LBS",
        "85 LBS",
        "95 LBS"
      ],
      "notes": [],
      "text": "Rating/Operating Dimensions Function 48\" 1000 PSI @ 100 deg F 52\" 900 PSI @ 100 deg F 72\" 500 PSI @ 100 deg FMaximum Operating Pressure 48\" and 52\" -20 deg F to 700 deg F @ 700 PSI 72\" -20 deg F to 700 deg F @ 500 PSIMaximum Operating Temperature 1000 PSI with 600# Flange Maximum Test Pressure 48\" , 52\" 72\" Maximum Bar Travel 150# & 600#Normal Line Stop Range 3\" - 12\" Size Range Attaching Flange Smooth Face O-ring 4\" 600# RTJAttaching Flange Bolt Size 1/2\"- 13 x 3-1/2\" O-ring RTJ 7/8\"-9 x 3\" Flat Faced RTJ Flange 7/8\"-9 x 3-1/2\" Raced Face RTJ Flange R 37 RTJ Gasket Size#427 (5.276\" OD x 4.725\" ID 0.275\" Cross Section)#348 (4.770\" OD x 4.350\" ID 0.210\" Cross Section)#344 (4.270\" OD x 3.850\" ID 0.210\" Cross Section)O-Ring Size 2\" Control Bar Diameter 3/8\" x 3\" Shoulder Bolt Control Bar Bolt Size 5/16\"- 18 Control Bar Bolt Nut Size 3/8\" Hex Key Bar Lock Wrench Size 70 LBS, 85 LBS, 95 LBSWeight With Out Housing"
    },
    {
      "id": "series-1-jackscrew-stack-ups-stv-pdf-3",
      "name": "3\" 150# Line Stop 48\" Jackscrew",
      "type": "Line Stop Stack-Up",
      "range": "3\", 48\"",
      "use": "Series 1 jackscrew STV stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups stv.pdf",
      "sourcePage": 3,
      "dimensions": [
        "62\"",
        "11\"",
        "4\"",
        "81.625\"",
        "4.625\"",
        "3\"",
        "48\""
      ],
      "weights": [
        "Line Stop Machine Weight ~ 70 LBSHousing and Head Weight ~ 80 LBSWeight BAValve Type 50#81.625\" 4.625\" Sandwich Type"
      ],
      "notes": [
        "BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
      ],
      "text": "62\" 11\" A 7\" 4\" Line Stop Machine Weight ~ 70 LBSHousing and Head Weight ~ 80 LBSWeight BAValve Type 50#81.625\" 4.625\" Sandwich Type 3\" 150# Line Stop 48\" Jackscrew BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
    },
    {
      "id": "series-1-jackscrew-stack-ups-stv-pdf-4",
      "name": "4\" 150# Line Stop 48\" Jackscrew",
      "type": "Line Stop Stack-Up",
      "range": "4\", 48\"",
      "use": "Series 1 jackscrew STV stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups stv.pdf",
      "sourcePage": 4,
      "dimensions": [
        "62\"",
        "13\"",
        "4\"",
        "84.25\"",
        "5.250\"",
        "48\""
      ],
      "weights": [
        "Line Stop Machine Weight ~ 70 LBSHousing and Head Weight ~ 85 LBSWeight BAValve Type 78#84.25\" 5.250\" Sandwich Type"
      ],
      "notes": [
        "BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
      ],
      "text": "62\" 13\" A 11\" 4\" Line Stop Machine Weight ~ 70 LBSHousing and Head Weight ~ 85 LBSWeight BAValve Type 78#84.25\" 5.250\" Sandwich Type 4\" 150# Line Stop 48\" Jackscrew BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
    },
    {
      "id": "series-1-jackscrew-stack-ups-stv-pdf-5",
      "name": "6\" 150# Line Stop 48\" Jackscrew",
      "type": "Line Stop Stack-Up",
      "range": "6\", 48\"",
      "use": "Series 1 jackscrew STV stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups stv.pdf",
      "sourcePage": 5,
      "dimensions": [
        "62\"",
        "17\"",
        "5\"",
        "89.5\"",
        "5.5\"",
        "6\"",
        "48\""
      ],
      "weights": [
        "Line Stop Machine Weight ~ 70 LBSHousing and Head Weight ~ 95 LBSWeight BAValve Type 142#89.5\" 5.5\" Sandwich Type"
      ],
      "notes": [
        "BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
      ],
      "text": "62\" 17\" A 14\" 5\" Line Stop Machine Weight ~ 70 LBSHousing and Head Weight ~ 95 LBSWeight BAValve Type 142#89.5\" 5.5\" Sandwich Type 6\" 150# Line Stop 48\" Jackscrew BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
    },
    {
      "id": "series-1-jackscrew-stack-ups-stv-pdf-6",
      "name": "8\" 150# Line Stop 48\" Jackscrew",
      "type": "Line Stop Stack-Up",
      "range": "8\", 48\"",
      "use": "Series 1 jackscrew STV stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups stv.pdf",
      "sourcePage": 6,
      "dimensions": [
        "62\"",
        "22\"",
        "6\"",
        "95.75\"",
        "5.750\"",
        "8\"",
        "48\""
      ],
      "weights": [
        "Line Stop Machine Weight ~ 70 LBSHousing and Head Weight ~ 135 LBSWeight BAValve Type 207#95.75\" 5.750\" Sandwich Type"
      ],
      "notes": [
        "BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
      ],
      "text": "62\" 22\" A 17\" 6\" Line Stop Machine Weight ~ 70 LBSHousing and Head Weight ~ 135 LBSWeight BAValve Type 207#95.75\" 5.750\" Sandwich Type 8\" 150# Line Stop 48\" Jackscrew BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
    },
    {
      "id": "series-1-jackscrew-stack-ups-stv-pdf-7",
      "name": "10\" 150# Line Stop 48\" Jackscrew",
      "type": "Line Stop Stack-Up",
      "range": "10\", 48\"",
      "use": "Series 1 jackscrew STV stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups stv.pdf",
      "sourcePage": 7,
      "dimensions": [
        "62\"",
        "25\"",
        "6\"",
        "99\"",
        "10\"",
        "48\""
      ],
      "weights": [
        "Line Stop Machine Weight ~ 70 LBSHousing and Head Weight ~ 215 LBSWeight BAValve Type 330#99\" 6\" Sandwich Type"
      ],
      "notes": [
        "BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
      ],
      "text": "62\" 25\" A 20\" 6\" Line Stop Machine Weight ~ 70 LBSHousing and Head Weight ~ 215 LBSWeight BAValve Type 330#99\" 6\" Sandwich Type 10\" 150# Line Stop 48\" Jackscrew BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
    },
    {
      "id": "series-1-jackscrew-stack-ups-stv-pdf-8",
      "name": "12\" 150# Line Stop 48\" Jackscrew",
      "type": "Line Stop Stack-Up",
      "range": "12\", 48\"",
      "use": "Series 1 jackscrew STV stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups stv.pdf",
      "sourcePage": 8,
      "dimensions": [
        "62\"",
        "27\"",
        "6\"",
        "101\"",
        "12\"",
        "48\""
      ],
      "weights": [
        "Line Stop Machine Weight ~ 70 LBSHousing and Head Weight ~ 350 LBSWeight BAValve Type 78#101\" 6\" Sandwich Type"
      ],
      "notes": [
        "BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
      ],
      "text": "62\" 27\" A 22\" 6\" Line Stop Machine Weight ~ 70 LBSHousing and Head Weight ~ 350 LBSWeight BAValve Type 78#101\" 6\" Sandwich Type 12\" 150# Line Stop 48\" Jackscrew BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
    },
    {
      "id": "series-1-jackscrew-stack-ups-stv-pdf-9",
      "name": "3\" 150# Line Stop 52\" Jackscrew",
      "type": "Line Stop Stack-Up",
      "range": "3\", 52\"",
      "use": "Series 1 jackscrew STV stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups stv.pdf",
      "sourcePage": 9,
      "dimensions": [
        "66\"",
        "11\"",
        "4\"",
        "85.625\"",
        "4.625\"",
        "3\"",
        "52\""
      ],
      "weights": [
        "Line Stop Machine Weight ~ 85 LBSHousing and Head Weight ~ 80 LBSWeight BAValve Type 50#85.625\" 4.625\" Sandwich Type"
      ],
      "notes": [
        "BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
      ],
      "text": "66\" 11\" A 7\" 4\" Line Stop Machine Weight ~ 85 LBSHousing and Head Weight ~ 80 LBSWeight BAValve Type 50#85.625\" 4.625\" Sandwich Type 3\" 150# Line Stop 52\" Jackscrew BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
    },
    {
      "id": "series-1-jackscrew-stack-ups-stv-pdf-10",
      "name": "4\" 150# Line Stop 52\" Jackscrew",
      "type": "Line Stop Stack-Up",
      "range": "4\", 52\"",
      "use": "Series 1 jackscrew STV stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups stv.pdf",
      "sourcePage": 10,
      "dimensions": [
        "66\"",
        "13\"",
        "4\"",
        "88.25\"",
        "5.250\"",
        "52\""
      ],
      "weights": [
        "Line Stop Machine Weight ~ 85 LBSHousing and Head Weight ~ 85 LBSWeight BAValve Type 78#88.25\" 5.250\" Sandwich Type"
      ],
      "notes": [
        "BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
      ],
      "text": "66\" 13\" A 11\" 4\" Line Stop Machine Weight ~ 85 LBSHousing and Head Weight ~ 85 LBSWeight BAValve Type 78#88.25\" 5.250\" Sandwich Type 4\" 150# Line Stop 52\" Jackscrew BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
    },
    {
      "id": "series-1-jackscrew-stack-ups-stv-pdf-11",
      "name": "6\" 150# Line Stop 52\" Jackscrew",
      "type": "Line Stop Stack-Up",
      "range": "6\", 52\"",
      "use": "Series 1 jackscrew STV stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups stv.pdf",
      "sourcePage": 11,
      "dimensions": [
        "66\"",
        "17\"",
        "5\"",
        "93.5\"",
        "5.5\"",
        "6\"",
        "52\""
      ],
      "weights": [
        "Line Stop Machine Weight ~ 85 LBSHousing and Head Weight ~ 95 LBSWeight BAValve Type 142#93.5\" 5.5\" Sandwich Type"
      ],
      "notes": [
        "BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
      ],
      "text": "66\" 17\" A 14\" 5\" Line Stop Machine Weight ~ 85 LBSHousing and Head Weight ~ 95 LBSWeight BAValve Type 142#93.5\" 5.5\" Sandwich Type 6\" 150# Line Stop 52\" Jackscrew BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
    },
    {
      "id": "series-1-jackscrew-stack-ups-stv-pdf-12",
      "name": "8\" 150# Line Stop 52\" Jackscrew",
      "type": "Line Stop Stack-Up",
      "range": "8\", 52\"",
      "use": "Series 1 jackscrew STV stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups stv.pdf",
      "sourcePage": 12,
      "dimensions": [
        "66\"",
        "22\"",
        "6\"",
        "99.75\"",
        "5.750\"",
        "8\"",
        "52\""
      ],
      "weights": [
        "Line Stop Machine Weight ~ 85 LBSHousing and Head Weight ~ 135 LBSWeight BAValve Type 207#99.75\" 5.750\" Sandwich Type"
      ],
      "notes": [
        "BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
      ],
      "text": "66\" 22\" A 17\" 6\" Line Stop Machine Weight ~ 85 LBSHousing and Head Weight ~ 135 LBSWeight BAValve Type 207#99.75\" 5.750\" Sandwich Type 8\" 150# Line Stop 52\" Jackscrew BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
    },
    {
      "id": "series-1-jackscrew-stack-ups-stv-pdf-13",
      "name": "10\" 150# Line Stop 52\" Jackscrew",
      "type": "Line Stop Stack-Up",
      "range": "10\", 52\"",
      "use": "Series 1 jackscrew STV stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups stv.pdf",
      "sourcePage": 13,
      "dimensions": [
        "66\"",
        "25\"",
        "6\"",
        "103\"",
        "10\"",
        "52\""
      ],
      "weights": [
        "Line Stop Machine Weight ~ 85 LBSHousing and Head Weight ~ 215 LBSWeight BAValve Type 330#103\" 6\" Sandwich Type"
      ],
      "notes": [
        "BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
      ],
      "text": "66\" 25\" A 20\" 6\" Line Stop Machine Weight ~ 85 LBSHousing and Head Weight ~ 215 LBSWeight BAValve Type 330#103\" 6\" Sandwich Type 10\" 150# Line Stop 52\" Jackscrew BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
    },
    {
      "id": "series-1-jackscrew-stack-ups-stv-pdf-14",
      "name": "12\" 150# Line Stop 52\" Jackscrew",
      "type": "Line Stop Stack-Up",
      "range": "12\", 52\"",
      "use": "Series 1 jackscrew STV stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups stv.pdf",
      "sourcePage": 14,
      "dimensions": [
        "66\"",
        "27\"",
        "6\"",
        "105\"",
        "12\"",
        "52\""
      ],
      "weights": [
        "Line Stop Machine Weight ~ 85 LBSHousing and Head Weight ~ 350 LBSWeight BAValve Type 78#105\" 6\" Sandwich Type"
      ],
      "notes": [
        "BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
      ],
      "text": "66\" 27\" A 22\" 6\" Line Stop Machine Weight ~ 85 LBSHousing and Head Weight ~ 350 LBSWeight BAValve Type 78#105\" 6\" Sandwich Type 12\" 150# Line Stop 52\" Jackscrew BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
    },
    {
      "id": "series-1-jackscrew-stack-ups-stv-pdf-15",
      "name": "3\" 150# Line Stop 72\" Jackscrew",
      "type": "Line Stop Stack-Up",
      "range": "3\", 72\"",
      "use": "Series 1 jackscrew STV stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups stv.pdf",
      "sourcePage": 15,
      "dimensions": [
        "90\"",
        "11\"",
        "4\"",
        "109.625\"",
        "4.625\"",
        "3\"",
        "72\""
      ],
      "weights": [
        "Line Stop Machine Weight ~ 95 LBSHousing and Head Weight ~ 80 LBSWeight BAValve Type 50#109.625\" 4.625\" Sandwich Type"
      ],
      "notes": [
        "BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
      ],
      "text": "90\" 11\" A 7\" 4\" Line Stop Machine Weight ~ 95 LBSHousing and Head Weight ~ 80 LBSWeight BAValve Type 50#109.625\" 4.625\" Sandwich Type 3\" 150# Line Stop 72\" Jackscrew BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
    },
    {
      "id": "series-1-jackscrew-stack-ups-stv-pdf-16",
      "name": "4\" 150# Line Stop 72\" Jackscrew",
      "type": "Line Stop Stack-Up",
      "range": "4\", 72\"",
      "use": "Series 1 jackscrew STV stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups stv.pdf",
      "sourcePage": 16,
      "dimensions": [
        "90\"",
        "13\"",
        "4\"",
        "112.25\"",
        "5.250\"",
        "72\""
      ],
      "weights": [
        "Line Stop Machine Weight ~ 95 LBSHousing and Head Weight ~ 85 LBSWeight BAValve Type 78#112.25\" 5.250\" Sandwich Type"
      ],
      "notes": [
        "BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
      ],
      "text": "90\" 13\" A 11\" 4\" Line Stop Machine Weight ~ 95 LBSHousing and Head Weight ~ 85 LBSWeight BAValve Type 78#112.25\" 5.250\" Sandwich Type 4\" 150# Line Stop 72\" Jackscrew BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
    },
    {
      "id": "series-1-jackscrew-stack-ups-stv-pdf-17",
      "name": "6\" 150# Line Stop 72\" Jackscrew",
      "type": "Line Stop Stack-Up",
      "range": "6\", 72\"",
      "use": "Series 1 jackscrew STV stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups stv.pdf",
      "sourcePage": 17,
      "dimensions": [
        "90\"",
        "17\"",
        "5\"",
        "117.5\"",
        "5.5\"",
        "6\"",
        "72\""
      ],
      "weights": [
        "Line Stop Machine Weight ~ 95 LBSHousing and Head Weight ~ 95 LBSWeight BAValve Type 142#117.5\" 5.5\" Sandwich Type"
      ],
      "notes": [
        "BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
      ],
      "text": "90\" 17\" A 14\" 5\" Line Stop Machine Weight ~ 95 LBSHousing and Head Weight ~ 95 LBSWeight BAValve Type 142#117.5\" 5.5\" Sandwich Type 6\" 150# Line Stop 72\" Jackscrew BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
    },
    {
      "id": "series-1-jackscrew-stack-ups-stv-pdf-18",
      "name": "8\" 150# Line Stop 72\" Jackscrew",
      "type": "Line Stop Stack-Up",
      "range": "8\", 72\"",
      "use": "Series 1 jackscrew STV stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups stv.pdf",
      "sourcePage": 18,
      "dimensions": [
        "90\"",
        "22\"",
        "6\"",
        "123.75\"",
        "5.750\"",
        "8\"",
        "72\""
      ],
      "weights": [
        "Line Stop Machine Weight ~ 95 LBSHousing and Head Weight ~ 135 LBSWeight BAValve Type 207#123.75\" 5.750\" Sandwich Type"
      ],
      "notes": [
        "BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
      ],
      "text": "90\" 22\" A 17\" 6\" Line Stop Machine Weight ~ 95 LBSHousing and Head Weight ~ 135 LBSWeight BAValve Type 207#123.75\" 5.750\" Sandwich Type 8\" 150# Line Stop 72\" Jackscrew BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
    },
    {
      "id": "series-1-jackscrew-stack-ups-stv-pdf-19",
      "name": "10\" 150# Line Stop 72\" Jackscrew",
      "type": "Line Stop Stack-Up",
      "range": "10\", 72\"",
      "use": "Series 1 jackscrew STV stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups stv.pdf",
      "sourcePage": 19,
      "dimensions": [
        "90\"",
        "25\"",
        "6\"",
        "127\"",
        "10\"",
        "72\""
      ],
      "weights": [
        "Line Stop Machine Weight ~ 95 LBSHousing and Head Weight ~ 215 LBSWeight BAValve Type 330#127\" 6\" Sandwich Type"
      ],
      "notes": [
        "BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
      ],
      "text": "90\" 25\" A 20\" 6\" Line Stop Machine Weight ~ 95 LBSHousing and Head Weight ~ 215 LBSWeight BAValve Type 330#127\" 6\" Sandwich Type 10\" 150# Line Stop 72\" Jackscrew BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
    },
    {
      "id": "series-1-jackscrew-stack-ups-stv-pdf-20",
      "name": "12\" 150# Line Stop 72\" Jackscrew",
      "type": "Line Stop Stack-Up",
      "range": "12\", 72\"",
      "use": "Series 1 jackscrew STV stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups stv.pdf",
      "sourcePage": 20,
      "dimensions": [
        "90\"",
        "27\"",
        "6\"",
        "129\"",
        "12\"",
        "72\""
      ],
      "weights": [
        "Line Stop Machine Weight ~ 95 LBSHousing and Head Weight ~ 350 LBSWeight BAValve Type 78#129\" 6\" Sandwich Type"
      ],
      "notes": [
        "BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
      ],
      "text": "90\" 27\" A 22\" 6\" Line Stop Machine Weight ~ 95 LBSHousing and Head Weight ~ 350 LBSWeight BAValve Type 78#129\" 6\" Sandwich Type 12\" 150# Line Stop 72\" Jackscrew BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
    },
    {
      "id": "series-1-jackscrew-stack-ups-stv-pdf-21",
      "name": "3\" 600# Line Stop 48\" Jackscrew",
      "type": "Line Stop Stack-Up",
      "range": "3\", 48\"",
      "use": "Series 1 jackscrew STV stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups stv.pdf",
      "sourcePage": 21,
      "dimensions": [
        "62\"",
        "13\"",
        "10\"",
        "98\"",
        "100.5\"",
        "15.5\"",
        "3\"",
        "48\"",
        "4\""
      ],
      "weights": [
        "Line Stop Machine Weight ~ 70 LBSHousing and Head Weight ~ 80 LBSWeight BAValve Type 200#98\" 13\" Sandwich Type 530#100.5\" 15.5\" M&J"
      ],
      "notes": [
        "BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings.This stack utilizes 4\" line stop equipment and a 3\" 600# x 4\" 600# spool below the valve.The A dimension includes the spool length."
      ],
      "text": "62\" 13\" A 7\" 10\" Line Stop Machine Weight ~ 70 LBSHousing and Head Weight ~ 80 LBSWeight BAValve Type 200#98\" 13\" Sandwich Type 530#100.5\" 15.5\" M&J 3\" 600# Line Stop 48\" Jackscrew BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings.This stack utilizes 4\" line stop equipment and a 3\" 600# x 4\" 600# spool below the valve.The A dimension includes the spool length."
    },
    {
      "id": "series-1-jackscrew-stack-ups-stv-pdf-22",
      "name": "4\" 600# Line Stop 48\" Jackscrew",
      "type": "Line Stop Stack-Up",
      "range": "4\", 48\"",
      "use": "Series 1 jackscrew STV stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups stv.pdf",
      "sourcePage": 22,
      "dimensions": [
        "62\"",
        "13\"",
        "6\"",
        "114.75\"",
        "5\"",
        "117.25\"",
        "7.5\"",
        "4\"",
        "48\""
      ],
      "weights": [
        "Line Stop Machine Weight ~ 70 LBSHousing and Head Weight ~ 85 LBSWeight BAValve Type 200#114.75\" 5\" Sandwich Type 530#117.25\" 7.5\" M&J"
      ],
      "notes": [
        "BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
      ],
      "text": "62\" 13\" A 11\" 6\" Line Stop Machine Weight ~ 70 LBSHousing and Head Weight ~ 85 LBSWeight BAValve Type 200#114.75\" 5\" Sandwich Type 530#117.25\" 7.5\" M&J 4\" 600# Line Stop 48\" Jackscrew BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
    },
    {
      "id": "series-1-jackscrew-stack-ups-stv-pdf-23",
      "name": "6\" 600# Line Stop 48\" Jackscrew",
      "type": "Line Stop Stack-Up",
      "range": "6\", 48\"",
      "use": "Series 1 jackscrew STV stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups stv.pdf",
      "sourcePage": 23,
      "dimensions": [
        "62\"",
        "17\"",
        "6\"",
        "91.5\"",
        "6.5\"",
        "92.5\"",
        "7.5\"",
        "48\""
      ],
      "weights": [
        "Line Stop Machine Weight ~ 70 LBSHousing and Head Weight ~ 95 LBSWeight BAValve Type 450#91.5\" 6.5\" Sandwich Type 915#92.5\" 7.5\" M&J"
      ],
      "notes": [
        "BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
      ],
      "text": "62\" 17\" A 14\" 6\" Line Stop Machine Weight ~ 70 LBSHousing and Head Weight ~ 95 LBSWeight BAValve Type 450#91.5\" 6.5\" Sandwich Type 915#92.5\" 7.5\" M&J 6\" 600# Line Stop 48\" Jackscrew BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
    },
    {
      "id": "series-1-jackscrew-stack-ups-stv-pdf-24",
      "name": "8\" 600# Line Stop 48\" Jackscrew",
      "type": "Line Stop Stack-Up",
      "range": "8\", 48\"",
      "use": "Series 1 jackscrew STV stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups stv.pdf",
      "sourcePage": 24,
      "dimensions": [
        "62\"",
        "22\"",
        "6\"",
        "97.125\"",
        "7.125\"",
        "98.5\"",
        "8.5\"",
        "8\"",
        "48\""
      ],
      "weights": [
        "Line Stop Machine Weight ~ 70 LBSHousing and Head Weight ~ 135 LBSWeight BAValve Type 207#97.125\" 7.125\" Sandwich Type 1120#98.5\" 8.5\" M&J"
      ],
      "notes": [
        "BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
      ],
      "text": "62\" 22\" A 17\" 6\" Line Stop Machine Weight ~ 70 LBSHousing and Head Weight ~ 135 LBSWeight BAValve Type 207#97.125\" 7.125\" Sandwich Type 1120#98.5\" 8.5\" M&J 8\" 600# Line Stop 48\" Jackscrew BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
    },
    {
      "id": "series-1-jackscrew-stack-ups-stv-pdf-25",
      "name": "10\" 600# Line Stop 48\" Jackscrew",
      "type": "Line Stop Stack-Up",
      "range": "10\", 48\"",
      "use": "Series 1 jackscrew STV stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups stv.pdf",
      "sourcePage": 25,
      "dimensions": [
        "62\"",
        "25\"",
        "6\"",
        "101\"",
        "8\"",
        "101.5\"",
        "8.5\"",
        "10\"",
        "48\""
      ],
      "weights": [
        "Line Stop Machine Weight ~ 70 LBSHousing and Head Weight ~ 215 LBSWeight BAValve Type 1400#101\" 8\" Sandwich Type 1600#101.5\" 8.5\" M&J"
      ],
      "notes": [
        "BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
      ],
      "text": "62\" 25\" A 20\" 6\" Line Stop Machine Weight ~ 70 LBSHousing and Head Weight ~ 215 LBSWeight BAValve Type 1400#101\" 8\" Sandwich Type 1600#101.5\" 8.5\" M&J 10\" 600# Line Stop 48\" Jackscrew BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
    },
    {
      "id": "series-1-jackscrew-stack-ups-stv-pdf-26",
      "name": "12\" 600# Line Stop 48\" Jackscrew",
      "type": "Line Stop Stack-Up",
      "range": "12\", 48\"",
      "use": "Series 1 jackscrew STV stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups stv.pdf",
      "sourcePage": 26,
      "dimensions": [
        "62\"",
        "27\"",
        "6\"",
        "105\"",
        "10\"",
        "103.5\"",
        "8.5\"",
        "12\"",
        "48\""
      ],
      "weights": [
        "Line Stop Machine Weight ~ 70 LBSHousing and Head Weight ~ 350 LBSWeight BAValve Type 1900#105\" 10\" Sandwich Type 2050#103.5\" 8.5\" M&J"
      ],
      "notes": [
        "BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
      ],
      "text": "62\" 27\" A 22\" 6\" Line Stop Machine Weight ~ 70 LBSHousing and Head Weight ~ 350 LBSWeight BAValve Type 1900#105\" 10\" Sandwich Type 2050#103.5\" 8.5\" M&J 12\" 600# Line Stop 48\" Jackscrew BNOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
    },
    {
      "id": "series-1-jackscrew-stack-ups-stv-pdf-27",
      "name": "3\" 600# Line Stop 52\" Jackscrew",
      "type": "Line Stop Stack-Up",
      "range": "3\", 52\"",
      "use": "Series 1 jackscrew STV stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups stv.pdf",
      "sourcePage": 27,
      "dimensions": [
        "66\"",
        "13\"",
        "10\"",
        "3\"",
        "52\"",
        "102\"",
        "104.5\"",
        "15.5\"",
        "4\""
      ],
      "weights": [
        "Line Stop Machine Weight ~ 85 LBSHousing and Head Weight ~ 80 LBS",
        "BWeight BAValve Type 200#102\" 13\" Sandwich Type 530#104.5\" 15.5\" M&J"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings.This stack utilizes 4\" line stop equipment and a 3\" 600# x 4\" 600# spool below the valve. The A dimension includes the spool length."
      ],
      "text": "66\" 13\" A 7\" 10\" Line Stop Machine Weight ~ 85 LBSHousing and Head Weight ~ 80 LBS 3\" 600# Line Stop 52\" Jackscrew BWeight BAValve Type 200#102\" 13\" Sandwich Type 530#104.5\" 15.5\" M&J NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings.This stack utilizes 4\" line stop equipment and a 3\" 600# x 4\" 600# spool below the valve. The A dimension includes the spool length."
    },
    {
      "id": "series-1-jackscrew-stack-ups-stv-pdf-28",
      "name": "4\" 600# Line Stop 52\" Jackscrew",
      "type": "Line Stop Stack-Up",
      "range": "4\", 52\"",
      "use": "Series 1 jackscrew STV stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups stv.pdf",
      "sourcePage": 28,
      "dimensions": [
        "66\"",
        "13\"",
        "4\"",
        "52\"",
        "88\"",
        "5\"",
        "90.5\"",
        "7.5\""
      ],
      "weights": [
        "Line Stop Machine Weight ~ 85 LBSHousing and Head Weight ~ 85 LBS",
        "BWeight BAValve Type 200#88\" 5\" Sandwich Type 530#90.5\" 7.5\" M&J"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
      ],
      "text": "66\" 13\" A 11\" 4\" Line Stop Machine Weight ~ 85 LBSHousing and Head Weight ~ 85 LBS 4\" 600# Line Stop 52\" Jackscrew BWeight BAValve Type 200#88\" 5\" Sandwich Type 530#90.5\" 7.5\" M&J NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
    },
    {
      "id": "series-1-jackscrew-stack-ups-stv-pdf-29",
      "name": "6\" 600# Line Stop 52\" Jackscrew",
      "type": "Line Stop Stack-Up",
      "range": "6\", 52\"",
      "use": "Series 1 jackscrew STV stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups stv.pdf",
      "sourcePage": 29,
      "dimensions": [
        "66\"",
        "17\"",
        "5\"",
        "6\"",
        "52\"",
        "94.5\"",
        "6.5\"",
        "95.5\"",
        "7.5\""
      ],
      "weights": [
        "Line Stop Machine Weight ~ 85 LBSHousing and Head Weight ~ 95 LBS",
        "BWeight BAValve Type 450#94.5\" 6.5\" Sandwich Type 915#95.5\" 7.5\" M&J"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
      ],
      "text": "66\" 17\" A 14\" 5\" Line Stop Machine Weight ~ 85 LBSHousing and Head Weight ~ 95 LBS 6\" 600# Line Stop 52\" Jackscrew BWeight BAValve Type 450#94.5\" 6.5\" Sandwich Type 915#95.5\" 7.5\" M&J NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
    },
    {
      "id": "series-1-jackscrew-stack-ups-stv-pdf-30",
      "name": "8\" 600# Line Stop 52\" Jackscrew",
      "type": "Line Stop Stack-Up",
      "range": "8\", 52\"",
      "use": "Series 1 jackscrew STV stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups stv.pdf",
      "sourcePage": 30,
      "dimensions": [
        "66\"",
        "22\"",
        "6\"",
        "8\"",
        "52\"",
        "81.125\"",
        "7.125\"",
        "82.5\"",
        "8.5\""
      ],
      "weights": [
        "Line Stop Machine Weight ~ 85 LBSHousing and Head Weight ~ 135 LBS",
        "BWeight BAValve Type 207#81.125\" 7.125\" Sandwich Type 1120#82.5\" 8.5\" M&J"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
      ],
      "text": "66\" 22\" A 17\" 6\" Line Stop Machine Weight ~ 85 LBSHousing and Head Weight ~ 135 LBS 8\" 600# Line Stop 52\" Jackscrew BWeight BAValve Type 207#81.125\" 7.125\" Sandwich Type 1120#82.5\" 8.5\" M&J NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
    },
    {
      "id": "series-1-jackscrew-stack-ups-stv-pdf-31",
      "name": "10\" 600# Line Stop 52\" Jackscrew",
      "type": "Line Stop Stack-Up",
      "range": "10\", 52\"",
      "use": "Series 1 jackscrew STV stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups stv.pdf",
      "sourcePage": 31,
      "dimensions": [
        "66\"",
        "25\"",
        "6\"",
        "10\"",
        "52\"",
        "105\"",
        "8\"",
        "105.5\"",
        "8.5\""
      ],
      "weights": [
        "Line Stop Machine Weight ~ 85 LBSHousing and Head Weight ~ 215 LBS",
        "BWeight BAValve Type 1400#105\" 8\" Sandwich Type 1600#105.5\" 8.5\" M&J"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
      ],
      "text": "66\" 25\" A 20\" 6\" Line Stop Machine Weight ~ 85 LBSHousing and Head Weight ~ 215 LBS 10\" 600# Line Stop 52\" Jackscrew BWeight BAValve Type 1400#105\" 8\" Sandwich Type 1600#105.5\" 8.5\" M&J NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
    },
    {
      "id": "series-1-jackscrew-stack-ups-stv-pdf-32",
      "name": "12\" 600# Line Stop 52\" Jackscrew",
      "type": "Line Stop Stack-Up",
      "range": "12\", 52\"",
      "use": "Series 1 jackscrew STV stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups stv.pdf",
      "sourcePage": 32,
      "dimensions": [
        "66\"",
        "27\"",
        "6\"",
        "12\"",
        "52\"",
        "109\"",
        "10\"",
        "107.5\"",
        "8.5\""
      ],
      "weights": [
        "Line Stop Machine Weight ~ 85 LBSHousing and Head Weight ~ 350 LBS",
        "BWeight BAValve Type 1900#109\" 10\" Sandwich Type 2050#107.5\" 8.5\" M&J"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
      ],
      "text": "66\" 27\" A 22\" 6\" Line Stop Machine Weight ~ 85 LBSHousing and Head Weight ~ 350 LBS 12\" 600# Line Stop 52\" Jackscrew BWeight BAValve Type 1900#109\" 10\" Sandwich Type 2050#107.5\" 8.5\" M&J NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
    },
    {
      "id": "series-1-jackscrew-stack-ups-stv-pdf-33",
      "name": "3\" 600# Line Stop 72\" Jackscrew",
      "type": "Line Stop Stack-Up",
      "range": "3\", 72\"",
      "use": "Series 1 jackscrew STV stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups stv.pdf",
      "sourcePage": 33,
      "dimensions": [
        "90\"",
        "13\"",
        "10\"",
        "3\"",
        "72\"",
        "126\"",
        "128.5\"",
        "15.5\"",
        "4\""
      ],
      "weights": [
        "Line Stop Machine Weight ~ 95 LBSHousing and Head Weight ~ 80 LBS",
        "BWeight BAValve Type 200#126\" 13\" Sandwich Type 530#128.5\" 15.5\" M&J"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings.This stack utilizes 4\" line stop equipment and a 3\" 600# x 4\" 600# spool below the valve. The A dimension includes the spool length."
      ],
      "text": "90\" 13\" A 7\" 10\" Line Stop Machine Weight ~ 95 LBSHousing and Head Weight ~ 80 LBS 3\" 600# Line Stop 72\" Jackscrew BWeight BAValve Type 200#126\" 13\" Sandwich Type 530#128.5\" 15.5\" M&J NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings.This stack utilizes 4\" line stop equipment and a 3\" 600# x 4\" 600# spool below the valve. The A dimension includes the spool length."
    },
    {
      "id": "series-1-jackscrew-stack-ups-stv-pdf-34",
      "name": "4\" 600# Line Stop 72\" Jackscrew",
      "type": "Line Stop Stack-Up",
      "range": "4\", 72\"",
      "use": "Series 1 jackscrew STV stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups stv.pdf",
      "sourcePage": 34,
      "dimensions": [
        "90\"",
        "13\"",
        "4\"",
        "72\"",
        "112\"",
        "5\"",
        "114.5\"",
        "7.5\""
      ],
      "weights": [
        "Line Stop Machine Weight ~ 95 LBSHousing and Head Weight ~ 85 LBS",
        "BWeight BAValve Type 200#112\" 5\" Sandwich Type 530#114.5\" 7.5\" M&J"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
      ],
      "text": "90\" 13\" A 11\" 4\" Line Stop Machine Weight ~ 95 LBSHousing and Head Weight ~ 85 LBS 4\" 600# Line Stop 72\" Jackscrew BWeight BAValve Type 200#112\" 5\" Sandwich Type 530#114.5\" 7.5\" M&J NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
    },
    {
      "id": "series-1-jackscrew-stack-ups-stv-pdf-35",
      "name": "6\" 600# Line Stop 72\" Jackscrew",
      "type": "Line Stop Stack-Up",
      "range": "6\", 72\"",
      "use": "Series 1 jackscrew STV stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups stv.pdf",
      "sourcePage": 35,
      "dimensions": [
        "90\"",
        "17\"",
        "5\"",
        "6\"",
        "72\"",
        "118.5\"",
        "6.5\"",
        "119.5\"",
        "7.5\""
      ],
      "weights": [
        "Line Stop Machine Weight ~ 95 LBSHousing and Head Weight ~ 95 LBS",
        "BWeight BAValve Type 450#118.5\" 6.5\" Sandwich Type 915#119.5\" 7.5\" M&J"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
      ],
      "text": "90\" 17\" A 14\" 5\" Line Stop Machine Weight ~ 95 LBSHousing and Head Weight ~ 95 LBS 6\" 600# Line Stop 72\" Jackscrew BWeight BAValve Type 450#118.5\" 6.5\" Sandwich Type 915#119.5\" 7.5\" M&J NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
    },
    {
      "id": "series-1-jackscrew-stack-ups-stv-pdf-36",
      "name": "8\" 600# Line Stop 72\" Jackscrew",
      "type": "Line Stop Stack-Up",
      "range": "8\", 72\"",
      "use": "Series 1 jackscrew STV stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups stv.pdf",
      "sourcePage": 36,
      "dimensions": [
        "90\"",
        "22\"",
        "6\"",
        "8\"",
        "72\"",
        "125.125\"",
        "7.125\"",
        "126.5\"",
        "8.5\""
      ],
      "weights": [
        "Line Stop Machine Weight ~ 95 LBSHousing and Head Weight ~ 135 LBS",
        "BWeight BAValve Type 207#125.125\" 7.125\" Sandwich Type 1120#126.5\" 8.5\" M&J"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
      ],
      "text": "90\" 22\" A 17\" 6\" Line Stop Machine Weight ~ 95 LBSHousing and Head Weight ~ 135 LBS 8\" 600# Line Stop 72\" Jackscrew BWeight BAValve Type 207#125.125\" 7.125\" Sandwich Type 1120#126.5\" 8.5\" M&J NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
    },
    {
      "id": "series-1-jackscrew-stack-ups-stv-pdf-37",
      "name": "10\" 600# Line Stop 72\" Jackscrew",
      "type": "Line Stop Stack-Up",
      "range": "10\", 72\"",
      "use": "Series 1 jackscrew STV stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups stv.pdf",
      "sourcePage": 37,
      "dimensions": [
        "90\"",
        "25\"",
        "6\"",
        "10\"",
        "72\"",
        "129\"",
        "8\"",
        "129.5\"",
        "8.5\""
      ],
      "weights": [
        "Line Stop Machine Weight ~ 95 LBSHousing and Head Weight ~ 215 LBS",
        "BWeight BAValve Type 1400#129\" 8\" Sandwich Type 1600#129.5\" 8.5\" M&J"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
      ],
      "text": "90\" 25\" A 20\" 6\" Line Stop Machine Weight ~ 95 LBSHousing and Head Weight ~ 215 LBS 10\" 600# Line Stop 72\" Jackscrew BWeight BAValve Type 1400#129\" 8\" Sandwich Type 1600#129.5\" 8.5\" M&J NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
    },
    {
      "id": "series-1-jackscrew-stack-ups-stv-pdf-38",
      "name": "12\" 600# Line Stop 72\" Jackscrew",
      "type": "Line Stop Stack-Up",
      "range": "12\", 72\"",
      "use": "Series 1 jackscrew STV stack-up pages.",
      "source": "Series 1 Jackscrew Stack ups stv.pdf",
      "sourcePage": 38,
      "dimensions": [
        "90\"",
        "27\"",
        "6\"",
        "12\"",
        "72\"",
        "133\"",
        "10\"",
        "131.5\"",
        "8.5\""
      ],
      "weights": [
        "Line Stop Machine Weight ~ 95 LBSHousing and Head Weight ~ 350 LBS",
        "BWeight BAValve Type 1900#133\" 10\" Sandwich Type 2050#131.5\" 8.5\" M&J"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
      ],
      "text": "90\" 27\" A 22\" 6\" Line Stop Machine Weight ~ 95 LBSHousing and Head Weight ~ 350 LBS 12\" 600# Line Stop 72\" Jackscrew BWeight BAValve Type 1900#133\" 10\" Sandwich Type 2050#131.5\" 8.5\" M&J NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.All dimensions are for plant series fittings."
    },
    {
      "id": "series-2-hyd-gate-valve-pdf-1",
      "name": "14\" -20\" HYDRAULIC LINE STOP MACHINE",
      "type": "Line Stop Stack-Up",
      "range": "14\", 20\"",
      "use": "Series 2 hydraulic gate valve stack-up pages.",
      "source": "Series 2 hyd gate valve.pdf",
      "sourcePage": 1,
      "dimensions": [
        "14\"",
        "20\"",
        "102\"",
        "3.5\"",
        "5/8\"",
        "5\""
      ],
      "weights": [],
      "notes": [],
      "text": "14\" -20\" HYDRAULIC LINE STOP MACHINE 102\" Travel-14\" 150# to 20\" 150# and 14\" 600# to 20\" 600# PRESSURE/TEMPERATURE LIMITS Maximum Operating Pressure @ 100 deg F 102\" Travel -----------------1480 psi Maximum Operating Temperature 102\" Travel ---------------- -20 to 180 deg F @ 1376 psi Control Bar Diameter ---------3.5\" Control Bar Bolt Size ----------5/8\" x 5\" Shoulder Bolt"
    },
    {
      "id": "series-2-hyd-gate-valve-pdf-2",
      "name": "Normal Line Stop Range 150# & 600#",
      "type": "Line Stop Stack-Up",
      "range": "102\", 14\", 20\", 22\" | 1480 PSI, 1376 PSI",
      "use": "Series 2 hydraulic gate valve stack-up pages.",
      "source": "Series 2 hyd gate valve.pdf",
      "sourcePage": 2,
      "dimensions": [
        "102\"",
        "14\"",
        "20\"",
        "22\"",
        "6\"",
        "5/8\"",
        "1/2\"",
        "1\"",
        "4\"",
        "5.270\"",
        "4.850\"",
        "0.210\"",
        "5.020\"",
        "4.600\"",
        "4-1/2\"",
        "3-1/2\""
      ],
      "weights": [
        "Weight With Out Housing 1062 LBS"
      ],
      "notes": [],
      "text": "Function Rating/Operating Dimensions Maximum Operating Pressure 1480 PSI @ 100 deg F Maximum Operating Temperature -20 deg F to 180 deg F @ 1376 PSI Maximum Test Pressure 1480 PSI with 600# Flange Maximum Bar Travel 102\" Normal Line Stop Range 150# & 600# Size Range 14\" - 20\" (22\" in some situations) Attaching Flange O-ring Smooth Face RTJ 6\" 600# Attaching Flange Bolt Size O-ring 5/8\"- 11 x 4-1/2\" RTJ Flat Faced RTJ Flange 1\"-8 x 3-1/2\" Raced Face RTJ Flange 1\"-8 x 4\" RTJ Gasket Size R 45 O-Ring Size #352 (5.270\" OD x 4.850\" ID 0.210\" Cross Section) #350 (5.020\" OD x 4.600\" ID 0.210\" Cross Section) Control Bar Diameter 3- 1/2\" Control Bar Bolt Size 5/8\" x 5\" Shoulder Bolt Control Bar Bolt Nut Size 1/2\"-13 Bar Lock Wrench Size 1/2\" Hex Key Weight With Out Housing 1062 LBS"
    },
    {
      "id": "series-2-hyd-gate-valve-pdf-3",
      "name": "14 - 20 Hydraulic Line Stop Machine 14\" 150# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "14\"",
      "use": "Series 2 hydraulic gate valve stack-up pages.",
      "source": "Series 2 hyd gate valve.pdf",
      "sourcePage": 3,
      "dimensions": [
        "128\"",
        "32\"",
        "15\"",
        "7 1/4\"",
        "182 1/4\"",
        "14\"",
        "23 7/8\""
      ],
      "weights": [
        "Line Stop Machine 862#",
        "Gate Valve 990#",
        "519#"
      ],
      "notes": [],
      "text": "128\" 32\" 15\" 7 1/4\" 182 1/4\" Line Stop Machine 862#14\" 150#Gate Valve 990#Housing 519#23 7/8\" 14 - 20 Hydraulic Line Stop Machine 14\" 150# Line Stop"
    },
    {
      "id": "series-2-hyd-gate-valve-pdf-4",
      "name": "14 - 20 Hydraulic Line Stop Machine 14\" 600# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "14\"",
      "use": "Series 2 hydraulic gate valve stack-up pages.",
      "source": "Series 2 hyd gate valve.pdf",
      "sourcePage": 4,
      "dimensions": [
        "128\"",
        "31\"",
        "35\"",
        "8 7/16\"",
        "202 7/16\"",
        "14\"",
        "23 7/8\""
      ],
      "weights": [
        "Line Stop Machine 862#",
        "Gate Valve 4250#",
        "762#"
      ],
      "notes": [],
      "text": "128\" 31\" 35\" 8 7/16\" 202 7/16\" Line Stop Machine 862#14\" 600#Gate Valve 4250#Housing 762#23 7/8\" 14 - 20 Hydraulic Line Stop Machine 14\" 600# Line Stop"
    },
    {
      "id": "series-2-hyd-gate-valve-pdf-5",
      "name": "14 - 20 Hydraulic Line Stop Machine 16\" 150# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "16\"",
      "use": "Series 2 hydraulic gate valve stack-up pages.",
      "source": "Series 2 hyd gate valve.pdf",
      "sourcePage": 5,
      "dimensions": [
        "128\"",
        "42\"",
        "16\"",
        "7 3/8\"",
        "193 3/8\"",
        "27 1/8\""
      ],
      "weights": [
        "Line Stop Machine 862#",
        "Gate Valve 1350#",
        "679#"
      ],
      "notes": [],
      "text": "128\" 42\" 16\" 7 3/8\" 193 3/8\" Line Stop Machine 862#16\" 150#Gate Valve 1350#Housing 679#27 1/8\" 14 - 20 Hydraulic Line Stop Machine 16\" 150# Line Stop"
    },
    {
      "id": "series-2-hyd-gate-valve-pdf-6",
      "name": "14 - 20 Hydraulic Line Stop Machine 16\" 600# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "16\"",
      "use": "Series 2 hydraulic gate valve stack-up pages.",
      "source": "Series 2 hyd gate valve.pdf",
      "sourcePage": 6,
      "dimensions": [
        "128\"",
        "35\"",
        "39\"",
        "9 1/16\"",
        "211 1/16\"",
        "16\"",
        "27 1/8\""
      ],
      "weights": [
        "Line Stop Machine 862#",
        "Gate Valve 4900#",
        "929#"
      ],
      "notes": [],
      "text": "128\" 35\" 39\" 9 1/16\" 211 1/16\" Line Stop Machine 862#16\" 600#Gate Valve 4900#Housing 929#27 1/8\" 14 - 20 Hydraulic Line Stop Machine 16\" 600# Line Stop"
    },
    {
      "id": "series-2-hyd-gate-valve-pdf-7",
      "name": "14 - 20 Hydraulic Line Stop Machine 18\" 150# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "18\"",
      "use": "Series 2 hydraulic gate valve stack-up pages.",
      "source": "Series 2 hyd gate valve.pdf",
      "sourcePage": 7,
      "dimensions": [
        "128\"",
        "45\"",
        "17\"",
        "7 1/2\"",
        "197 1/2\"",
        "18\"",
        "29 1/2\""
      ],
      "weights": [
        "Line Stop Machine 862#",
        "Gate Valve 1815#",
        "947#"
      ],
      "notes": [],
      "text": "128\" 45\" 17\" 7 1/2\" 197 1/2\" Line Stop Machine 862#18\" 150#Gate Valve 1815#Housing 947#29 1/2\" 14 - 20 Hydraulic Line Stop Machine 18\" 150# Line Stop"
    },
    {
      "id": "series-2-hyd-gate-valve-pdf-8",
      "name": "14 - 20 Hydraulic Line Stop Machine 18\" 600# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "18\"",
      "use": "Series 2 hydraulic gate valve stack-up pages.",
      "source": "Series 2 hyd gate valve.pdf",
      "sourcePage": 8,
      "dimensions": [
        "128\"",
        "39\"",
        "43\"",
        "9 1/16\"",
        "219 1/16\"",
        "18\"",
        "27 1/8\""
      ],
      "weights": [
        "Line Stop Machine 862#",
        "Gate Valve 5000#",
        "1422#"
      ],
      "notes": [],
      "text": "128\" 39\" 43\" 9 1/16\" 219 1/16\" Line Stop Machine 862#18\" 600#Gate Valve 5000#Housing 1422#27 1/8\" 14 - 20 Hydraulic Line Stop Machine 18\" 600# Line Stop"
    },
    {
      "id": "series-2-hyd-gate-valve-pdf-9",
      "name": "14 - 20 Hydraulic Line Stop Machine 20\" 150# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "20\"",
      "use": "Series 2 hydraulic gate valve stack-up pages.",
      "source": "Series 2 hyd gate valve.pdf",
      "sourcePage": 9,
      "dimensions": [
        "128\"",
        "47\"",
        "18\"",
        "8 1/2\"",
        "201 1/2\"",
        "20\"",
        "32\""
      ],
      "weights": [
        "Line Stop Machine 862#",
        "Gate Valve 2150#",
        "1044#"
      ],
      "notes": [],
      "text": "128\" 47\" 18\" 8 1/2\" 201 1/2\" Line Stop Machine 862#20\" 150#Gate Valve 2150#Housing 1044#32\" 14 - 20 Hydraulic Line Stop Machine 20\" 150# Line Stop"
    },
    {
      "id": "series-2-hyd-gate-valve-pdf-10",
      "name": "14 - 20 Hydraulic Line Stop Machine 20\" 600# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "20\"",
      "use": "Series 2 hydraulic gate valve stack-up pages.",
      "source": "Series 2 hyd gate valve.pdf",
      "sourcePage": 10,
      "dimensions": [
        "128\"",
        "50\"",
        "46\"",
        "10 3/16\"",
        "234 3/16\"",
        "20\"",
        "32\""
      ],
      "weights": [
        "Line Stop Machine 862#",
        "000#",
        "1569#"
      ],
      "notes": [],
      "text": "128\" 50\" 46\" 10 3/16\" 234 3/16\" Line Stop Machine 862#20\" 600#Gate Valve 11,000#Housing 1569#32\" 14 - 20 Hydraulic Line Stop Machine 20\" 600# Line Stop"
    },
    {
      "id": "series-2-hyd-stv-pdf-1",
      "name": "14\" -20\" HYDRAULIC LINE STOP MACHINE",
      "type": "Line Stop Stack-Up",
      "range": "14\", 20\"",
      "use": "Series 2 hydraulic STV stack-up pages.",
      "source": "Series 2 hyd stv.pdf",
      "sourcePage": 1,
      "dimensions": [
        "14\"",
        "20\"",
        "102\"",
        "3.5\"",
        "5/8\"",
        "5\""
      ],
      "weights": [],
      "notes": [],
      "text": "14\" -20\" HYDRAULIC LINE STOP MACHINE 102\" Travel-14\" 150# to 20\" 150# and 14\" 600# to 20\" 600# PRESSURE/TEMPERATURE LIMITS Maximum Operating Pressure @ 100 deg F 102\" Travel -----------------1480 psi Maximum Operating Temperature 102\" Travel ---------------- -20 to 180 deg F @ 1376 psi Control Bar Diameter ---------3.5\" Control Bar Bolt Size ----------5/8\" x 5\" Shoulder Bolt"
    },
    {
      "id": "series-2-hyd-stv-pdf-2",
      "name": "Normal Line Stop Range 150# & 600#",
      "type": "Line Stop Stack-Up",
      "range": "102\", 14\", 20\", 22\" | 1480 PSI, 1376 PSI",
      "use": "Series 2 hydraulic STV stack-up pages.",
      "source": "Series 2 hyd stv.pdf",
      "sourcePage": 2,
      "dimensions": [
        "102\"",
        "14\"",
        "20\"",
        "22\"",
        "6\"",
        "5/8\"",
        "1/2\"",
        "1\"",
        "4\"",
        "5.270\"",
        "4.850\"",
        "0.210\"",
        "5.020\"",
        "4.600\"",
        "4-1/2\"",
        "3-1/2\""
      ],
      "weights": [
        "Weight With Out Housing 1062 LBS"
      ],
      "notes": [],
      "text": "Function Rating/Operating Dimensions Maximum Operating Pressure 1480 PSI @ 100 deg F Maximum Operating Temperature -20 deg F to 180 deg F @ 1376 PSI Maximum Test Pressure 1480 PSI with 600# Flange Maximum Bar Travel 102\" Normal Line Stop Range 150# & 600# Size Range 14\" - 20\" (22\" in some situations) Attaching Flange O-ring Smooth Face RTJ 6\" 600# Attaching Flange Bolt Size O-ring 5/8\"- 11 x 4-1/2\" RTJ Flat Faced RTJ Flange 1\"-8 x 3-1/2\" Raced Face RTJ Flange 1\"-8 x 4\" RTJ Gasket Size R 45 O-Ring Size #352 (5.270\" OD x 4.850\" ID 0.210\" Cross Section) #350 (5.020\" OD x 4.600\" ID 0.210\" Cross Section) Control Bar Diameter 3- 1/2\" Control Bar Bolt Size 5/8\" x 5\" Shoulder Bolt Control Bar Bolt Nut Size 1/2\"-13 Bar Lock Wrench Size 1/2\" Hex Key Weight With Out Housing 1062 LBS"
    },
    {
      "id": "series-2-hyd-stv-pdf-3",
      "name": "14 - 20 Hydraulic Line Stop Machine 14\" 600# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "14\"",
      "use": "Series 2 hydraulic STV stack-up pages.",
      "source": "Series 2 hyd stv.pdf",
      "sourcePage": 3,
      "dimensions": [
        "128\"",
        "31\"",
        "35\"",
        "8 7/16\"",
        "202 7/16\"",
        "23 7/8\"",
        "14\"",
        "16\""
      ],
      "weights": [
        "62#",
        "Housing 762#"
      ],
      "notes": [],
      "text": "128\" 31\" 35\" 8 7/16\" 202 7/16\" Line Stop Machine 8 62# Housing 762# 23 7/8\" 14 - 20 Hydraulic Line Stop Machine 14\" 600# Line Stop 16\" Line Stop Equipment, 16\" Pipeline Valve and a 14\" 600# x 16\" 600# Spool Utilized."
    },
    {
      "id": "series-2-hyd-stv-pdf-4",
      "name": "14 - 20 Hydraulic Line Stop Machine 16\" 150# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "16\"",
      "use": "Series 2 hydraulic STV stack-up pages.",
      "source": "Series 2 hyd stv.pdf",
      "sourcePage": 4,
      "dimensions": [
        "128\"",
        "42\"",
        "16\"",
        "7 3/8\"",
        "193 3/8\"",
        "27 1/8\""
      ],
      "weights": [
        "Line Stop Machine 862#",
        "Housing 679#"
      ],
      "notes": [],
      "text": "128\" 42\" 16\" 7 3/8\" 193 3/8\" Line Stop Machine 862# Housing 679# 27 1/8\" 14 - 20 Hydraulic Line Stop Machine 16\" 150# Line Stop"
    },
    {
      "id": "series-2-hyd-stv-pdf-5",
      "name": "14 - 20 Hydraulic Line Stop Machine 16\" 600# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "16\"",
      "use": "Series 2 hydraulic STV stack-up pages.",
      "source": "Series 2 hyd stv.pdf",
      "sourcePage": 5,
      "dimensions": [
        "128\"",
        "35\"",
        "39\"",
        "9 1/16\"",
        "211 1/16\"",
        "27 1/8\"",
        "16\""
      ],
      "weights": [
        "Line Stop Machine 862#",
        "Housing 929#"
      ],
      "notes": [],
      "text": "128\" 35\" 39\" 9 1/16\" 211 1/16\" Line Stop Machine 862# Housing 929# 27 1/8\" 14 - 20 Hydraulic Line Stop Machine 16\" 600# Line Stop"
    },
    {
      "id": "series-2-hyd-stv-pdf-6",
      "name": "14 - 20 Hydraulic Line Stop Machine 18\" 600# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "18\"",
      "use": "Series 2 hydraulic STV stack-up pages.",
      "source": "Series 2 hyd stv.pdf",
      "sourcePage": 6,
      "dimensions": [
        "128\"",
        "39\"",
        "43\"",
        "9 1/16\"",
        "219 1/16\"",
        "27 1/8\"",
        "18\"",
        "20\""
      ],
      "weights": [
        "Line Stop Machine 862#",
        "Housing 1422#"
      ],
      "notes": [],
      "text": "128\" 39\" 43\" 9 1/16\" 219 1/16\" Line Stop Machine 862# Housing 1422# 27 1/8\" 14 - 20 Hydraulic Line Stop Machine 18\" 600# Line Stop 20\" 600# Line Stop Equipment, 20\" Pipeline Valve and an 18\" 600# x 20\" 600# Spool Utilized."
    },
    {
      "id": "series-2-hyd-stv-pdf-7",
      "name": "14 - 20 Hydraulic Line Stop Machine 20\" 150# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "20\"",
      "use": "Series 2 hydraulic STV stack-up pages.",
      "source": "Series 2 hyd stv.pdf",
      "sourcePage": 7,
      "dimensions": [
        "128\"",
        "47\"",
        "18\"",
        "8 1/2\"",
        "201 1/2\"",
        "32\"",
        "20\""
      ],
      "weights": [
        "Line Stop Machine 862#",
        "Housing 1044#"
      ],
      "notes": [],
      "text": "128\" 47\" 18\" 8 1/2\" 201 1/2\" Line Stop Machine 862# Housing 1044# 32\" 14 - 20 Hydraulic Line Stop Machine 20\" 150# Line Stop"
    },
    {
      "id": "series-2-hyd-stv-pdf-8",
      "name": "14 - 20 Hydraulic Line Stop Machine 20\" 600# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "20\"",
      "use": "Series 2 hydraulic STV stack-up pages.",
      "source": "Series 2 hyd stv.pdf",
      "sourcePage": 8,
      "dimensions": [
        "128\"",
        "50\"",
        "46\"",
        "10 3/16\"",
        "234 3/16\"",
        "32\"",
        "20\""
      ],
      "weights": [
        "Line Stop Machine 862#",
        "Housing 1569#"
      ],
      "notes": [],
      "text": "128\" 50\" 46\" 10 3/16\" 234 3/16\" Line Stop Machine 862# Housing 1569# 32\" 14 - 20 Hydraulic Line Stop Machine 20\" 600# Line Stop"
    },
    {
      "id": "series-2-mechanical-gate-valve-pdf-1",
      "name": "14\" -20\" MECHANICAL LINE STOP MACHINE",
      "type": "Line Stop Stack-Up",
      "range": "14\", 20\"",
      "use": "Series 2 mechanical gate valve stack-up pages.",
      "source": "Series 2 mechanical gate valve.pdf",
      "sourcePage": 1,
      "dimensions": [
        "14\"",
        "20\"",
        "102\"",
        "3.5\"",
        "5/8\"",
        "5\""
      ],
      "weights": [],
      "notes": [],
      "text": "14\" -20\" MECHANICAL LINE STOP MACHINE 102\" Travel-14\" 150# to 20\" 150# and 14\" 600# to 20\" 600# PRESSURE/TEMPERATURE LIMITS Maximum Operating Pressure @ 100 deg F 102\" Travel -----------------1480 psi Maximum Operating Temperature 102\" Travel ---------------- -20 to 180 deg F @ 1376 psi Control Bar Diameter ---------3.5\" Control Bar Bolt Size ----------5/8\" x 5\" Shoulder Bolt"
    },
    {
      "id": "series-2-mechanical-gate-valve-pdf-2",
      "name": "Normal Line Stop Range 150# & 600#",
      "type": "Line Stop Stack-Up",
      "range": "102\", 14\", 20\", 22\" | 1480 PSI, 1376 PSI",
      "use": "Series 2 mechanical gate valve stack-up pages.",
      "source": "Series 2 mechanical gate valve.pdf",
      "sourcePage": 2,
      "dimensions": [
        "102\"",
        "14\"",
        "20\"",
        "22\"",
        "6\"",
        "5/8\"",
        "1/2\"",
        "1\"",
        "4\"",
        "5.270\"",
        "4.850\"",
        "0.210\"",
        "5.020\"",
        "4.600\"",
        "4-1/2\"",
        "3-1/2\""
      ],
      "weights": [
        "Weight With Out Housing 1062 LBS"
      ],
      "notes": [],
      "text": "Function Rating/Operating Dimensions Maximum Operating Pressure 1480 PSI @ 100 deg F Maximum Operating Temperature -20 deg F to 180 deg F @ 1376 PSI Maximum Test Pressure 1480 PSI with 600# Flange Maximum Bar Travel 102\" Normal Line Stop Range 150# & 600# Size Range 14\" - 20\" (22\" in some situations) Attaching Flange O-ring Smooth Face RTJ 6\" 600# Attaching Flange Bolt Size O-ring 5/8\"- 11 x 4-1/2\" RTJ Flat Faced RTJ Flange 1\"-8 x 3-1/2\" Raced Face RTJ Flange 1\"-8 x 4\" RTJ Gasket Size R 45 O-Ring Size #352 (5.270\" OD x 4.850\" ID 0.210\" Cross Section) #350 (5.020\" OD x 4.600\" ID 0.210\" Cross Section) Control Bar Diameter 3- 1/2\" Control Bar Bolt Size 5/8\" x 5\" Shoulder Bolt Control Bar Bolt Nut Size 1/2\"-13 Bar Lock Wrench Size 1/2\" Hex Key Weight With Out Housing 1062 LBS"
    },
    {
      "id": "series-2-mechanical-gate-valve-pdf-3",
      "name": "184 1/4\" Line Stop Machine 1250#14\" 150# Gate Valve 990#Housing 519#23 7/8\"",
      "type": "Line Stop Stack-Up",
      "range": "184 1/4\", 14\", 23 7/8\" | 1250#, 990#",
      "use": "Series 2 mechanical gate valve stack-up pages.",
      "source": "Series 2 mechanical gate valve.pdf",
      "sourcePage": 3,
      "dimensions": [
        "82\"",
        "130\"",
        "32\"",
        "15\"",
        "7 1/4\"",
        "184 1/4\"",
        "14\"",
        "23 7/8\""
      ],
      "weights": [
        "Line Stop Machine 1250#",
        "Gate Valve 990#",
        "519#"
      ],
      "notes": [],
      "text": "82\" 130\" 32\" 15\" 7 1/4\" 184 1/4\" Line Stop Machine 1250#14\" 150#Gate Valve 990#Housing 519#23 7/8\""
    },
    {
      "id": "series-2-mechanical-gate-valve-pdf-4",
      "name": "204 7/16\" Line Stop Machine 1250#14\" 600# Gate Valve 4250#Housing 762#23 7/8\"",
      "type": "Line Stop Stack-Up",
      "range": "204 7/16\", 14\", 23 7/8\" | 1250#, 4250#",
      "use": "Series 2 mechanical gate valve stack-up pages.",
      "source": "Series 2 mechanical gate valve.pdf",
      "sourcePage": 4,
      "dimensions": [
        "82\"",
        "130\"",
        "31\"",
        "35\"",
        "8 7/16\"",
        "204 7/16\"",
        "14\"",
        "23 7/8\""
      ],
      "weights": [
        "Line Stop Machine 1250#",
        "Gate Valve 4250#",
        "762#"
      ],
      "notes": [],
      "text": "82\" 130\" 31\" 35\" 8 7/16\" 204 7/16\" Line Stop Machine 1250#14\" 600#Gate Valve 4250#Housing 762#23 7/8\""
    },
    {
      "id": "series-2-mechanical-gate-valve-pdf-5",
      "name": "195 3/8\" Line Stop Machine 1250#16\" 150# Gate Valve 1350#Housing 679#27 1/8\"",
      "type": "Line Stop Stack-Up",
      "range": "195 3/8\", 16\", 27 1/8\" | 1250#, 1350#",
      "use": "Series 2 mechanical gate valve stack-up pages.",
      "source": "Series 2 mechanical gate valve.pdf",
      "sourcePage": 5,
      "dimensions": [
        "82\"",
        "130\"",
        "42\"",
        "16\"",
        "7 3/8\"",
        "195 3/8\"",
        "27 1/8\""
      ],
      "weights": [
        "Line Stop Machine 1250#",
        "Gate Valve 1350#",
        "679#"
      ],
      "notes": [],
      "text": "82\" 130\" 42\" 16\" 7 3/8\" 195 3/8\" Line Stop Machine 1250#16\" 150#Gate Valve 1350#Housing 679#27 1/8\""
    },
    {
      "id": "series-2-mechanical-gate-valve-pdf-6",
      "name": "213 1/16\" Line Stop Machine 1250#16\" 600# Gate Valve 4900#Housing 929#27 1/8\"",
      "type": "Line Stop Stack-Up",
      "range": "213 1/16\", 16\", 27 1/8\" | 1250#, 4900#",
      "use": "Series 2 mechanical gate valve stack-up pages.",
      "source": "Series 2 mechanical gate valve.pdf",
      "sourcePage": 6,
      "dimensions": [
        "82\"",
        "130\"",
        "35\"",
        "39\"",
        "9 1/16\"",
        "213 1/16\"",
        "16\"",
        "27 1/8\""
      ],
      "weights": [
        "Line Stop Machine 1250#",
        "Gate Valve 4900#",
        "929#"
      ],
      "notes": [],
      "text": "82\" 130\" 35\" 39\" 9 1/16\" 213 1/16\" Line Stop Machine 1250#16\" 600#Gate Valve 4900#Housing 929#27 1/8\""
    },
    {
      "id": "series-2-mechanical-gate-valve-pdf-7",
      "name": "199 1/2\" Line Stop Machine 1250#18\" 150# Gate Valve 1815#Housing 947#29 1/2\"",
      "type": "Line Stop Stack-Up",
      "range": "199 1/2\", 18\", 29 1/2\" | 1250#, 1815#",
      "use": "Series 2 mechanical gate valve stack-up pages.",
      "source": "Series 2 mechanical gate valve.pdf",
      "sourcePage": 7,
      "dimensions": [
        "82\"",
        "130\"",
        "45\"",
        "17\"",
        "7 1/2\"",
        "199 1/2\"",
        "18\"",
        "29 1/2\""
      ],
      "weights": [
        "Line Stop Machine 1250#",
        "Gate Valve 1815#",
        "947#"
      ],
      "notes": [],
      "text": "82\" 130\" 45\" 17\" 7 1/2\" 199 1/2\" Line Stop Machine 1250#18\" 150#Gate Valve 1815#Housing 947#29 1/2\""
    },
    {
      "id": "series-2-mechanical-gate-valve-pdf-8",
      "name": "221 7/16\" Line Stop Machine 1250#18\" 600# Gate Valve 5000#Housing 1422#29 1/2\"",
      "type": "Line Stop Stack-Up",
      "range": "221 7/16\", 18\", 29 1/2\" | 1250#, 5000#",
      "use": "Series 2 mechanical gate valve stack-up pages.",
      "source": "Series 2 mechanical gate valve.pdf",
      "sourcePage": 8,
      "dimensions": [
        "82\"",
        "130\"",
        "39\"",
        "43\"",
        "9 7/16\"",
        "221 7/16\"",
        "18\"",
        "29 1/2\""
      ],
      "weights": [
        "Line Stop Machine 1250#",
        "Gate Valve 5000#",
        "1422#"
      ],
      "notes": [],
      "text": "82\" 130\" 39\" 43\" 9 7/16\" 221 7/16\" Line Stop Machine 1250#18\" 600#Gate Valve 5000#Housing 1422#29 1/2\""
    },
    {
      "id": "series-2-mechanical-gate-valve-pdf-9",
      "name": "201 1/2\" Line Stop Machine 1250#20\" 150# Gate Valve 2150#Housing 1044#32\"",
      "type": "Line Stop Stack-Up",
      "range": "201 1/2\", 20\", 32\" | 1250#, 2150#",
      "use": "Series 2 mechanical gate valve stack-up pages.",
      "source": "Series 2 mechanical gate valve.pdf",
      "sourcePage": 9,
      "dimensions": [
        "82\"",
        "130\"",
        "45\"",
        "18\"",
        "8 1/2\"",
        "201 1/2\"",
        "20\"",
        "32\""
      ],
      "weights": [
        "Line Stop Machine 1250#",
        "Gate Valve 2150#",
        "1044#"
      ],
      "notes": [],
      "text": "82\" 130\" 45\" 18\" 8 1/2\" 201 1/2\" Line Stop Machine 1250#20\" 150#Gate Valve 2150#Housing 1044#32\""
    },
    {
      "id": "series-2-mechanical-gate-valve-pdf-10",
      "name": "236 3/16\" Line Stop Machine 1250#20\" 600# Gate Valve 11,000#Housing 1569#32\"",
      "type": "Line Stop Stack-Up",
      "range": "236 3/16\", 20\", 32\" | 1250#, 000#",
      "use": "Series 2 mechanical gate valve stack-up pages.",
      "source": "Series 2 mechanical gate valve.pdf",
      "sourcePage": 10,
      "dimensions": [
        "82\"",
        "130\"",
        "50\"",
        "46\"",
        "10 3/16\"",
        "236 3/16\"",
        "20\"",
        "32\""
      ],
      "weights": [
        "Line Stop Machine 1250#",
        "000#",
        "1569#"
      ],
      "notes": [],
      "text": "82\" 130\" 50\" 46\" 10 3/16\" 236 3/16\" Line Stop Machine 1250#20\" 600#Gate Valve 11,000#Housing 1569#32\""
    },
    {
      "id": "series-3-hyd-gate-valve-pdf-1",
      "name": "24\" -36\" HYDRAULIC LINE STOP MACHINE",
      "type": "Line Stop Stack-Up",
      "range": "24\", 36\"",
      "use": "Series 3 hydraulic gate valve stack-up pages.",
      "source": "Series 3 hyd gate valve.pdf",
      "sourcePage": 1,
      "dimensions": [
        "24\"",
        "36\"",
        "140\"",
        "4.5\"",
        "3/4\"",
        "5-1/2\""
      ],
      "weights": [],
      "notes": [],
      "text": "24\" -36\" HYDRAULIC LINE STOP MACHINE 140\" Travel-24\" 150# to 36\" 150# and 24\" 600# to 36\" 600# PRESSURE/TEMPERATURE LIMITS Maximum Operating Pressure @ 100 deg F 140\" Travel -----------------1480 psi Maximum Operating Temperature 140\" Travel ---------------- -20 to 180 deg F @ 1376 psi Control Bar Diameter ---------4.5\" Control Bar Bolt Size -------3/4\" x 5-1/2\" Shoulder Bolt"
    },
    {
      "id": "series-3-hyd-gate-valve-pdf-2",
      "name": "Normal Line Stop Range 150# & 600#",
      "type": "Line Stop Stack-Up",
      "range": "140\", 24\", 36\", 22\" | 1480 PSI, 1376 PSI",
      "use": "Series 3 hydraulic gate valve stack-up pages.",
      "source": "Series 3 hyd gate valve.pdf",
      "sourcePage": 2,
      "dimensions": [
        "140\"",
        "24\"",
        "36\"",
        "22\"",
        "6\"",
        "5/8\"",
        "1\"",
        "1/2\"",
        "4\"",
        "6.275\"",
        "0.275\"",
        "3/4\"",
        "3-1/2\""
      ],
      "weights": [
        "Weight With Out Housing 2400 LBS"
      ],
      "notes": [],
      "text": "Function Rating/Operating Dimensions Maximum Operating Pressure 1480 PSI @ 100 deg F Maximum Operating Temperature -20 deg F to 180 deg F @ 1376 PSI Maximum Test Pressure 1480 PSI with 600# Flange Maximum Bar Travel 140\" Normal Line Stop Range 150# & 600# Size Range 24\" - 36\" (22\" in some situations) Attaching Flange O-ring Smooth Face RTJ 6\" 600# Attaching Flange Bolt Size O-ring 5/8\"- 11 x 6\" RTJ Flat Faced RTJ Flange 1\"-8 x 3-1/2\" Raced Face RTJ Flange 1\"-8 x 4\" RTJ Gasket Size R 45 O-Ring Size #435 (6.275\" OD x 5.725 0.275\" Cross Section) Control Bar Diameter 4\" Control Bar Bolt Size 3/4\" x 6\" Shoulder Bolt Control Bar Bolt Nut Size 5/8\"-11 Bar Lock Wrench Size 1/2\" Hex Key Weight With Out Housing 2400 LBS"
    },
    {
      "id": "series-3-hyd-gate-valve-pdf-3",
      "name": "24 - 36 Hydraulic Line Stop Machine 24\" 150# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "24\"",
      "use": "Series 3 hydraulic gate valve stack-up pages.",
      "source": "Series 3 hyd gate valve.pdf",
      "sourcePage": 3,
      "dimensions": [
        "166\"",
        "52\"",
        "20\"",
        "8 1/2\"",
        "246 1/2\"",
        "24\"",
        "37 1/8\""
      ],
      "weights": [
        "Line Stop Machine 1000#",
        "Gate Valve 3260#",
        "3026#"
      ],
      "notes": [],
      "text": "166\" 52\" 20\" 8 1/2\" 246 1/2\" Line Stop Machine 1000#24\" 150#Gate Valve 3260#Housing 3026#37 1/8\" 24 - 36 Hydraulic Line Stop Machine 24\" 150# Line Stop"
    },
    {
      "id": "series-3-hyd-gate-valve-pdf-4",
      "name": "24 - 36 Hydraulic Line Stop Machine 24\" 600# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "24\"",
      "use": "Series 3 hydraulic gate valve stack-up pages.",
      "source": "Series 3 hyd gate valve.pdf",
      "sourcePage": 4,
      "dimensions": [
        "166\"",
        "52\"",
        "55\"",
        "10 15/16\"",
        "283 15/16\"",
        "24\"",
        "37 1/8\""
      ],
      "weights": [
        "Line Stop Machine 1000#",
        "500#",
        "2647#"
      ],
      "notes": [],
      "text": "166\" 52\" 55\" 10 15/16\" 283 15/16\" Line Stop Machine 1000#24\" 600#Gate Valve 12,500#Housing 2647#37 1/8\" 24 - 36 Hydraulic Line Stop Machine 24\" 600# Line Stop"
    },
    {
      "id": "series-3-hyd-gate-valve-pdf-5",
      "name": "24 - 36 Hydraulic Line Stop Machine 30\" 150# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "30\"",
      "use": "Series 3 hydraulic gate valve stack-up pages.",
      "source": "Series 3 hyd gate valve.pdf",
      "sourcePage": 5,
      "dimensions": [
        "166\"",
        "60\"",
        "24\"",
        "8 9/16\"",
        "258 9/16\"",
        "30\"",
        "56\""
      ],
      "weights": [
        "Line Stop Machine 1000#",
        "Gate Valve 5315#",
        "3099#"
      ],
      "notes": [],
      "text": "166\" 60\" 24\" 8 9/16\" 258 9/16\" Line Stop Machine 1000#30\" 150#Gate Valve 5315#Housing 3099#56\" 24 - 36 Hydraulic Line Stop Machine 30\" 150# Line Stop"
    },
    {
      "id": "series-3-hyd-gate-valve-pdf-6",
      "name": "24 - 36 Hydraulic Line Stop Machine 30\" 600# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "30\"",
      "use": "Series 3 hydraulic gate valve stack-up pages.",
      "source": "Series 3 hyd gate valve.pdf",
      "sourcePage": 6,
      "dimensions": [
        "166\"",
        "60\"",
        "65\"",
        "13 3/16\"",
        "304 3/16\"",
        "30\"",
        "56\""
      ],
      "weights": [
        "Line Stop Machine 1000#",
        "000#",
        "4114#"
      ],
      "notes": [],
      "text": "166\" 60\" 65\" 13 3/16\" 304 3/16\" Line Stop Machine 1000#30\" 600#Gate Valve 14,000#Housing 4114#56\" 24 - 36 Hydraulic Line Stop Machine 30\" 600# Line Stop"
    },
    {
      "id": "series-3-hyd-gate-valve-pdf-7",
      "name": "24 - 36 Hydraulic Line Stop Machine 36\" 150# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "36\"",
      "use": "Series 3 hydraulic gate valve stack-up pages.",
      "source": "Series 3 hyd gate valve.pdf",
      "sourcePage": 7,
      "dimensions": [
        "166\"",
        "67\"",
        "28\"",
        "10 1/2\"",
        "271 1/2\"",
        "36\"",
        "61\""
      ],
      "weights": [
        "Line Stop Machine 1000#",
        "Gate Valve 7000#",
        "4652#"
      ],
      "notes": [],
      "text": "166\" 67\" 28\" 10 1/2\" 271 1/2\" Line Stop Machine 1000#36\" 150#Gate Valve 7000#Housing 4652#61\" 24 - 36 Hydraulic Line Stop Machine 36\" 150# Line Stop"
    },
    {
      "id": "series-3-hyd-gate-valve-pdf-8",
      "name": "24 - 36 Hydraulic Line Stop Machine 36\" 600# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "36\"",
      "use": "Series 3 hydraulic gate valve stack-up pages.",
      "source": "Series 3 hyd gate valve.pdf",
      "sourcePage": 8,
      "dimensions": [
        "166\"",
        "67\"",
        "82\"",
        "15 11/16\"",
        "330 11/16\"",
        "36\"",
        "61\""
      ],
      "weights": [
        "Line Stop Machine 1000#",
        "000#",
        "8232#"
      ],
      "notes": [],
      "text": "166\" 67\" 82\" 15 11/16\" 330 11/16\" Line Stop Machine 1000#36\" 600#Gate Valve 22,000#Housing 8232#61\" 24 - 36 Hydraulic Line Stop Machine 36\" 600# Line Stop"
    },
    {
      "id": "series-3-hyd-stv-pdf-1",
      "name": "24\" -36\" HYDRAULIC LINE STOP MACHINE 140\" Travel-24\" 150# to 36\" 150# and 24\" 600# to 36\" 600#",
      "type": "Line Stop Stack-Up",
      "range": "24\", 36\", 140\"",
      "use": "Series 3 hydraulic STV stack-up pages.",
      "source": "Series 3 hyd stv.pdf",
      "sourcePage": 1,
      "dimensions": [
        "24\"",
        "36\"",
        "4.5\"",
        "3/4\"",
        "5-1/2\""
      ],
      "weights": [],
      "notes": [],
      "text": "24\" -36\" HYDRAULIC LINE STOP MACHINE 140\" Travel-24\" 150# to 36\" 150# and 24\" 600# to 36\" 600# PRESSURE/TEMPERATURE LIMITS Maximum Operating Pressure @ 100 deg F 140\" Travel -----------------1480 psi Maximum Operating Temperature 140\" Travel ---------------- -20 to 180 deg F @ 1376 psi Control Bar Diameter ---------4.5\" Control Bar Bolt Size -------3/4\" x 5-1/2\" Shoulder Bolt"
    },
    {
      "id": "series-3-hyd-stv-pdf-2",
      "name": "Rating/Operating Dimensions Function 1480 PSI @ 100 deg FMaximum Operating Pressure-20 deg F to...",
      "type": "Line Stop Stack-Up",
      "range": "36\", 22\" | 600#",
      "use": "Series 3 hydraulic STV stack-up pages.",
      "source": "Series 3 hyd stv.pdf",
      "sourcePage": 2,
      "dimensions": [
        "36\"",
        "22\"",
        "8\"",
        "6\"",
        "1/2\"",
        "4\"",
        "6.275\"",
        "0.275\"",
        "2\"",
        "3-1/2\""
      ],
      "weights": [
        "imum Operating Temperature 1480 PSI with 600#",
        "2400 LBS"
      ],
      "notes": [],
      "text": "Rating/Operating Dimensions Function 1480 PSI @ 100 deg FMaximum Operating Pressure-20 deg F to 180 deg F @ 1376 PSIMaximum Operating Temperature 1480 PSI with 600# Flange Maximum Test Pressure 140\" Maximum Bar Travel 150# & 600#Normal Line Stop Range 24\" - 36\" (22\" in some situations)Size Range Attaching Flange Smooth Face O-ring 6\" 600# RTJAttaching Flange Bolt Size 5/8\"- 11 x 6\" O-ring RTJ 1\"-8 x 3-1/2\" Flat Faced RTJ Flange 1\"-8 x 4\" Raced Face RTJ Flange R 45 RTJ Gasket Size#435 (6.275\" OD x 5.725 0.275\" Cross Section)O-Ring Size 4\" Control Bar Diameter 3/4\" x 6\" Shoulder Bolt Control Bar Bolt Size 5/8\"-11 Control Bar Bolt Nut Size 1/2\" Hex Key Bar Lock Wrench Size 2400 LBSWeight With Out Housing"
    },
    {
      "id": "series-3-hyd-stv-pdf-3",
      "name": "24 - 36 Hydraulic Line Stop Machine 24\" 150# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "24\"",
      "use": "Series 3 hydraulic STV stack-up pages.",
      "source": "Series 3 hyd stv.pdf",
      "sourcePage": 3,
      "dimensions": [
        "166\"",
        "52\"",
        "10.375\"",
        "8.5\"",
        "236.875\"",
        "37 1/8\"",
        "24\""
      ],
      "weights": [
        "Line Stop Machine 1000#",
        "3026#"
      ],
      "notes": [],
      "text": "166\" 52\" 10.375\" 8.5\" 236.875\" Line Stop Machine 1000#Housing 3026#37 1/8\" 24 - 36 Hydraulic Line Stop Machine 24\" 150# Line Stop"
    },
    {
      "id": "series-3-hyd-stv-pdf-4",
      "name": "24 - 36 Hydraulic Line Stop Machine 24\" 600# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "24\"",
      "use": "Series 3 hydraulic STV stack-up pages.",
      "source": "Series 3 hyd stv.pdf",
      "sourcePage": 4,
      "dimensions": [
        "166\"",
        "52\"",
        "37 1/8\"",
        "24\"",
        "242.813\"",
        "13.875\"",
        "242.318\"",
        "13.380\""
      ],
      "weights": [
        "Weight BAValve Type 8300#242.813\" 13.875\" Slab 7073#242.318\" 13.380\" M&J"
      ],
      "notes": [],
      "text": "166\" 52\" A 10.938\" BLine Stop Machine 1000#Housing 2647#37 1/8\" 24 - 36 Hydraulic Line Stop Machine 24\" 600# Line Stop Weight BAValve Type 8300#242.813\" 13.875\" Slab 7073#242.318\" 13.380\" M&J"
    },
    {
      "id": "series-3-hyd-stv-pdf-5",
      "name": "24 - 36 Hydraulic Line Stop Machine 30\" 150# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "30\"",
      "use": "Series 3 hydraulic STV stack-up pages.",
      "source": "Series 3 hyd stv.pdf",
      "sourcePage": 5,
      "dimensions": [
        "166\"",
        "60\"",
        "10.625\"",
        "8.625\"",
        "245.25\"",
        "56\"",
        "30\""
      ],
      "weights": [
        "Line Stop Machine 1000#",
        "3099#"
      ],
      "notes": [],
      "text": "166\" 60\" 10.625\" 8.625\" 245.25\" Line Stop Machine 1000#Housing 3099#56\" 24 - 36 Hydraulic Line Stop Machine 30\" 150# Line Stop"
    },
    {
      "id": "series-3-hyd-stv-pdf-6",
      "name": "24 - 36 Hydraulic Line Stop Machine 30\" 600# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "30\"",
      "use": "Series 3 hydraulic STV stack-up pages.",
      "source": "Series 3 hyd stv.pdf",
      "sourcePage": 6,
      "dimensions": [
        "166\"",
        "60\"",
        "56\"",
        "30\"",
        "256.938\"",
        "17.75\"",
        "254.688\"",
        "15.5\""
      ],
      "weights": [
        "Weight BAValve Type 14000#256.938\" 17.75\" Slab 12120#254.688\" 15.5\" M&J"
      ],
      "notes": [],
      "text": "166\" 60\" A 13.188\" BLine Stop Machine 1000#Housing 4114#56\" 24 - 36 Hydraulic Line Stop Machine 30\" 600# Line Stop Weight BAValve Type 14000#256.938\" 17.75\" Slab 12120#254.688\" 15.5\" M&J"
    },
    {
      "id": "series-3-hyd-stv-pdf-7",
      "name": "24 - 36 Hydraulic Line Stop Machine 36\" 600# Line Stop",
      "type": "Line Stop Stack-Up",
      "range": "36\"",
      "use": "Series 3 hydraulic STV stack-up pages.",
      "source": "Series 3 hyd stv.pdf",
      "sourcePage": 7,
      "dimensions": [
        "166\"",
        "67\"",
        "61\"",
        "36\"",
        "274.188\"",
        "25.5\"",
        "266.568\"",
        "17.88\""
      ],
      "weights": [
        "Weight BAValve Type 23000#274.188\" 25.5\" Slab 20400#266.568\" 17.88\" M&J"
      ],
      "notes": [],
      "text": "166\" 67\" A 15.688\" BLine Stop Machine 1000#Housing 8232#61\" 24 - 36 Hydraulic Line Stop Machine 36\" 600# Line Stop Weight BAValve Type 23000#274.188\" 25.5\" Slab 20400#266.568\" 17.88\" M&J"
    },
    {
      "id": "series-3-mechanical-gate-valve-pdf-1",
      "name": "24\" -36\" HYDRAULIC LINE STOP MACHINE",
      "type": "Line Stop Stack-Up",
      "range": "24\", 36\"",
      "use": "Series 3 mechanical gate valve stack-up pages.",
      "source": "Series 3 Mechanical gate valve.pdf",
      "sourcePage": 1,
      "dimensions": [
        "24\"",
        "36\"",
        "140\"",
        "4\"",
        "3/4\"",
        "5-1/2\""
      ],
      "weights": [],
      "notes": [],
      "text": "24\" -36\" HYDRAULIC LINE STOP MACHINE 140\" Travel-24\" 150# to 36\" 150# and 24\" 600# to 36\" 600# PRESSURE/TEMPERATURE LIMITS Maximum Operating Pressure @ 100 deg F 140\" Travel -----------------1480 psi Maximum Operating Temperature 140\" Travel ---------------- -20 to 180 deg F @ 1376 psi Control Bar Diameter ---------4\" Control Bar Bolt Size -------3/4\" x 5-1/2\" Shoulder Bolt"
    },
    {
      "id": "series-3-mechanical-gate-valve-pdf-2",
      "name": "Normal Line Stop Range 150# & 600#",
      "type": "Line Stop Stack-Up",
      "range": "140\", 24\", 36\", 22\" | 1480 PSI, 1376 PSI",
      "use": "Series 3 mechanical gate valve stack-up pages.",
      "source": "Series 3 Mechanical gate valve.pdf",
      "sourcePage": 2,
      "dimensions": [
        "140\"",
        "24\"",
        "36\"",
        "22\"",
        "6\"",
        "5/8\"",
        "1\"",
        "1/2\"",
        "4\"",
        "6.275\"",
        "0.275\"",
        "3/4\"",
        "3-1/2\""
      ],
      "weights": [
        "Weight With Out Housing 2400 LBS"
      ],
      "notes": [],
      "text": "Function Rating/Operating Dimensions Maximum Operating Pressure 1480 PSI @ 100 deg F Maximum Operating Temperature -20 deg F to 180 deg F @ 1376 PSI Maximum Test Pressure 1480 PSI with 600# Flange Maximum Bar Travel 140\" Normal Line Stop Range 150# & 600# Size Range 24\" - 36\" (22\" in some situations) Attaching Flange O-ring Smooth Face RTJ 6\" 600# Attaching Flange Bolt Size O-ring 5/8\"- 11 x 6\" RTJ Flat Faced RTJ Flange 1\"-8 x 3-1/2\" Raced Face RTJ Flange 1\"-8 x 4\" RTJ Gasket Size R 45 O-Ring Size #435 (6.275\" OD x 5.725 0.275\" Cross Section) Control Bar Diameter 4\" Control Bar Bolt Size 3/4\" x 6\" Shoulder Bolt Control Bar Bolt Nut Size 5/8\"-11 Bar Lock Wrench Size 1/2\" Hex Key Weight With Out Housing 2400 LBS"
    },
    {
      "id": "series-3-mechanical-gate-valve-pdf-3",
      "name": "24\" 150# MA-140 LINE STOP MACHINE Valve 3153 lbs",
      "type": "Line Stop Stack-Up",
      "range": "24\"",
      "use": "Series 3 mechanical gate valve stack-up pages.",
      "source": "Series 3 Mechanical gate valve.pdf",
      "sourcePage": 3,
      "dimensions": [
        "24.19\"",
        "171.88\"",
        "20\"",
        "51.75\"",
        "9.125\"",
        "24\""
      ],
      "weights": [
        "24.19\" 171.88\" MA-140 2100 lbs 13.50\"",
        "Housing 855 lbs",
        "24\" 150# MA-140 LINE STOP MACHINE Valve 3153 lbs"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
      ],
      "text": "24.19\" 171.88\" MA-140 2100 lbs 13.50\" Housing 855 lbs SAFETY FIRST - QUALITY ALWAYS 20\" 51.75\" 9.125\" NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE. 24\" 150# MA-140 LINE STOP MACHINE Valve 3153 lbs"
    },
    {
      "id": "series-3-mechanical-gate-valve-pdf-4",
      "name": "24\" 600# MA-140 LINE STOP MACHINE",
      "type": "Line Stop Stack-Up",
      "range": "24\"",
      "use": "Series 3 mechanical gate valve stack-up pages.",
      "source": "Series 3 Mechanical gate valve.pdf",
      "sourcePage": 4,
      "dimensions": [
        "24\"",
        "54.50\"",
        "11.875\"",
        "55\"",
        "24.19\"",
        "13.50\""
      ],
      "weights": [
        "Housing 2190 lbs MA-140 2100 lbs 171.88\"",
        "Valve 10337 lbs"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB.",
        "NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.SAFETY FIRST - QUALITY ALWAYS"
      ],
      "text": "NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. 24\" 600# MA-140 LINE STOP MACHINE NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.SAFETY FIRST - QUALITY ALWAYS Housing 2190 lbs MA-140 2100 lbs 171.88\" 54.50\" 11.875\" 55\" 24.19\" 13.50\" Valve 10337 lbs"
    },
    {
      "id": "series-3-mechanical-gate-valve-pdf-5",
      "name": "30\" 150# MA-140 LINE STOP MACHINE",
      "type": "Line Stop Stack-Up",
      "range": "30\"",
      "use": "Series 3 mechanical gate valve stack-up pages.",
      "source": "Series 3 Mechanical gate valve.pdf",
      "sourcePage": 5,
      "dimensions": [
        "171.88\"",
        "66\"",
        "8.750\"",
        "24\"",
        "30\"",
        "13.50\""
      ],
      "weights": [
        "Housing 3100 lbs",
        "Valve 4827 lbs"
      ],
      "notes": [
        "NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.24.19\" 171.88\" MA-140 2100 lbs",
        "NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB."
      ],
      "text": "SAFETY FIRST - QUALITY ALWAYS Housing 3100 lbs NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE.24.19\" 171.88\" MA-140 2100 lbs 66\" 8.750\" 24\" NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. 30\" 150# MA-140 LINE STOP MACHINE 13.50\" Valve 4827 lbs"
    },
    {
      "id": "series-3-mechanical-gate-valve-pdf-6",
      "name": "36\" 150# MA-140 LINE STOP MACHINE",
      "type": "Line Stop Stack-Up",
      "range": "36\"",
      "use": "Series 3 mechanical gate valve stack-up pages.",
      "source": "Series 3 Mechanical gate valve.pdf",
      "sourcePage": 6,
      "dimensions": [
        "24.19\"",
        "13.5\"",
        "72.5\"",
        "9.688\"",
        "28\"",
        "36\""
      ],
      "weights": [
        "Housing 2673 lbs 171.88\" MA-140 2100 lbs"
      ],
      "notes": [
        "NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB.",
        "NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
      ],
      "text": "24.19\" 13.5\" SAFETY FIRST - QUALITY ALWAYS Housing 2673 lbs 171.88\" MA-140 2100 lbs 72.5\" 9.688\" 28\" NOTE: EQUIPMENT AVAILABILITY MUST BE VERIFIED BEFORE THE START OF THE JOB. 36\" 150# MA-140 LINE STOP MACHINE NOTE: ALL WEIGHTS AND DIMENSIONS ARE BASED ON AVAILABLE DATA AND SUBJECT TO CHANGE."
    }
  ],
  "manuals": [
    {
      "name": "IP 304 / 406 / 508 Manual",
      "type": "Manual Index",
      "range": "IP 304, IP 406, IP 508",
      "use": "Indexed tapping-machine manual source; full manual is not inline yet.",
      "source": "IP304 406 508, 2009.pdf",
      "sourcePage": "-",
      "dimensions": [],
      "weights": [],
      "notes": [],
      "text": "Manual index entry. Use the source file name for cross-checking until this manual is converted into app-native reference data."
    },
    {
      "name": "IP 914XL Manual",
      "type": "Manual Index",
      "range": "IP 914XL",
      "use": "Indexed tapping-machine manual source; full manual is not inline yet.",
      "source": "IP914XL new manual.pdf",
      "sourcePage": "-",
      "dimensions": [],
      "weights": [],
      "notes": [],
      "text": "Manual index entry. Use the source file name for cross-checking until this manual is converted into app-native reference data."
    },
    {
      "name": "IPSCO IP100 Manual",
      "type": "Manual Index",
      "range": "IP100",
      "use": "Indexed tapping-machine manual source; full manual is not inline yet.",
      "source": "ipsco ip100.pdf",
      "sourcePage": "-",
      "dimensions": [],
      "weights": [],
      "notes": [],
      "text": "Manual index entry. Use the source file name for cross-checking until this manual is converted into app-native reference data."
    },
    {
      "name": "Series 1-4 Hydraulic Actuator Manual",
      "type": "Manual Index",
      "range": "Series 1 through 4",
      "use": "Indexed hydraulic actuator manual source; full manual is not inline yet.",
      "source": "Series 1 to 4 hydraulic actuator manual.pdf",
      "sourcePage": "-",
      "dimensions": [],
      "weights": [],
      "notes": [],
      "text": "Manual index entry. Use the source file name for cross-checking until this manual is converted into app-native reference data."
    },
    {
      "name": "72 Jack Screw Actuator",
      "type": "Manual Index",
      "range": "72 inch actuator",
      "use": "Indexed jack screw actuator source; document is not inline yet.",
      "source": "72Jack Screw Actuator-R2-furmanite.doc",
      "sourcePage": "-",
      "dimensions": [],
      "weights": [],
      "notes": [],
      "text": "Manual index entry. Use the source file name for cross-checking until this document is converted into app-native reference data."
    }
  ],
  "stackupNote": "Extracted source-page records, not a substitute for the source drawing. Equipment availability must be verified before the start of the job. Weights and dimensions are based on available data and subject to change. Confirm labels and layout in the PDF; extracted text can contain OCR artifacts. Manual index entries remain placeholders, not complete inline manuals.",
  "stackupSources": [
    {
      "name": "Hot Tap Stackups.pdf",
      "path": "../reference/stackups/Hot%20Tap%20Stackups.pdf"
    },
    {
      "name": "Hi Stops Stack ups.pdf",
      "path": "../reference/stackups/Hi%20Stops%20Stack%20ups.pdf"
    },
    {
      "name": "HTP Stackups.pdf",
      "path": "../reference/stackups/HTP%20Stackups.pdf"
    },
    {
      "name": "Mueller Stack ups.pdf",
      "path": "../reference/stackups/Mueller%20Stack%20ups.pdf"
    },
    {
      "name": "Qualitech Stackup.pdf",
      "path": "../reference/stackups/Qualitech%20Stackup.pdf"
    },
    {
      "name": "Series 1 Hyd Stack ups gate valve.pdf",
      "path": "../reference/stackups/Series%201%20Hyd%20Stack%20ups%20gate%20valve.pdf"
    },
    {
      "name": "Series 1 Hyd Stack ups stv.pdf",
      "path": "../reference/stackups/Series%201%20Hyd%20Stack%20ups%20stv.pdf"
    },
    {
      "name": "Series 1 Jackscrew Stack ups gate valve.pdf",
      "path": "../reference/stackups/Series%201%20Jackscrew%20Stack%20ups%20gate%20valve.pdf"
    },
    {
      "name": "Series 1 Jackscrew Stack ups stv.pdf",
      "path": "../reference/stackups/Series%201%20Jackscrew%20Stack%20ups%20stv.pdf"
    },
    {
      "name": "Series 2 hyd gate valve.pdf",
      "path": "../reference/stackups/Series%202%20hyd%20gate%20valve.pdf"
    },
    {
      "name": "Series 2 hyd stv.pdf",
      "path": "../reference/stackups/Series%202%20hyd%20stv.pdf"
    },
    {
      "name": "Series 2 mechanical gate valve.pdf",
      "path": "../reference/stackups/Series%202%20mechanical%20gate%20valve.pdf"
    },
    {
      "name": "Series 3 hyd gate valve.pdf",
      "path": "../reference/stackups/Series%203%20hyd%20gate%20valve.pdf"
    },
    {
      "name": "Series 3 hyd stv.pdf",
      "path": "../reference/stackups/Series%203%20hyd%20stv.pdf"
    },
    {
      "name": "Series 3 Mechanical gate valve.pdf",
      "path": "../reference/stackups/Series%203%20Mechanical%20gate%20valve.pdf"
    }
  ],
  "graphonic": {
    "150": [
      {
        "size": "1/2",
        "bolts": "4",
        "boltSize": "0.50",
        "minTorque": 7,
        "preferredTorque": 37,
        "source": "Scan p.2"
      },
      {
        "size": "3/4",
        "bolts": "4",
        "boltSize": "0.50",
        "minTorque": 10,
        "preferredTorque": 60,
        "source": "Scan p.2"
      },
      {
        "size": "1",
        "bolts": "4",
        "boltSize": "0.50",
        "minTorque": 13,
        "preferredTorque": 60,
        "source": "Scan p.2"
      },
      {
        "size": "1-1/4",
        "bolts": "4",
        "boltSize": "0.50",
        "minTorque": 20,
        "preferredTorque": 60,
        "source": "Scan p.2"
      },
      {
        "size": "1-1/2",
        "bolts": "4",
        "boltSize": "0.50",
        "minTorque": 26,
        "preferredTorque": 60,
        "source": "Scan p.2"
      },
      {
        "size": "2",
        "bolts": "4",
        "boltSize": "0.63",
        "minTorque": 52,
        "preferredTorque": 120,
        "source": "Scan p.2"
      },
      {
        "size": "2-1/2",
        "bolts": "4",
        "boltSize": "0.63",
        "minTorque": 61,
        "preferredTorque": 120,
        "source": "Scan p.2"
      },
      {
        "size": "3",
        "bolts": "4",
        "boltSize": "0.63",
        "minTorque": 89,
        "preferredTorque": 120,
        "source": "Scan p.2"
      },
      {
        "size": "4",
        "bolts": "8",
        "boltSize": "0.63",
        "minTorque": 63,
        "preferredTorque": 120,
        "source": "Scan p.2"
      },
      {
        "size": "5",
        "bolts": "8",
        "boltSize": "0.75",
        "minTorque": 88,
        "preferredTorque": 200,
        "source": "Scan p.2"
      },
      {
        "size": "6",
        "bolts": "8",
        "boltSize": "0.75",
        "minTorque": 111,
        "preferredTorque": 200,
        "source": "Scan p.2"
      },
      {
        "size": "8",
        "bolts": "8",
        "boltSize": "0.75",
        "minTorque": 150,
        "preferredTorque": 200,
        "source": "Scan p.2"
      },
      {
        "size": "10",
        "bolts": "12",
        "boltSize": "0.88",
        "minTorque": 141,
        "preferredTorque": 320,
        "source": "Scan p.2"
      },
      {
        "size": "12",
        "bolts": "12",
        "boltSize": "0.88",
        "minTorque": 187,
        "preferredTorque": 320,
        "source": "Scan p.2"
      },
      {
        "size": "14",
        "bolts": "12",
        "boltSize": "1.00",
        "minTorque": 238,
        "preferredTorque": 490,
        "source": "Scan p.2"
      },
      {
        "size": "16",
        "bolts": "16",
        "boltSize": "1.00",
        "minTorque": 226,
        "preferredTorque": 490,
        "source": "Scan p.2"
      },
      {
        "size": "18",
        "bolts": "16",
        "boltSize": "1.13",
        "minTorque": 336,
        "preferredTorque": 710,
        "source": "Scan p.2"
      },
      {
        "size": "20",
        "bolts": "20",
        "boltSize": "1.13",
        "minTorque": 296,
        "preferredTorque": 710,
        "source": "Scan p.2"
      },
      {
        "size": "24",
        "bolts": "20",
        "boltSize": "1.25",
        "minTorque": 422,
        "preferredTorque": 1000,
        "source": "Scan p.2"
      }
    ],
    "300": [
      {
        "size": "1/2",
        "bolts": "4",
        "boltSize": "0.50",
        "minTorque": 9,
        "preferredTorque": 37,
        "source": "Scan p.2"
      },
      {
        "size": "3/4",
        "bolts": "4",
        "boltSize": "0.63",
        "minTorque": 16,
        "preferredTorque": 67,
        "source": "Scan p.2"
      },
      {
        "size": "1",
        "bolts": "4",
        "boltSize": "0.63",
        "minTorque": 21,
        "preferredTorque": 89,
        "source": "Scan p.2"
      },
      {
        "size": "1-1/4",
        "bolts": "4",
        "boltSize": "0.63",
        "minTorque": 33,
        "preferredTorque": 120,
        "source": "Scan p.2"
      },
      {
        "size": "1-1/2",
        "bolts": "4",
        "boltSize": "0.75",
        "minTorque": 48,
        "preferredTorque": 200,
        "source": "Scan p.2"
      },
      {
        "size": "2",
        "bolts": "8",
        "boltSize": "0.63",
        "minTorque": 35,
        "preferredTorque": 120,
        "source": "Scan p.2"
      },
      {
        "size": "2-1/2",
        "bolts": "8",
        "boltSize": "0.75",
        "minTorque": 45,
        "preferredTorque": 188,
        "source": "Scan p.2"
      },
      {
        "size": "3",
        "bolts": "8",
        "boltSize": "0.75",
        "minTorque": 66,
        "preferredTorque": 200,
        "source": "Scan p.2"
      },
      {
        "size": "4",
        "bolts": "8",
        "boltSize": "0.75",
        "minTorque": 94,
        "preferredTorque": 200,
        "source": "Scan p.2"
      },
      {
        "size": "5",
        "bolts": "8",
        "boltSize": "0.75",
        "minTorque": 117,
        "preferredTorque": 200,
        "source": "Scan p.2"
      },
      {
        "size": "6",
        "bolts": "12",
        "boltSize": "0.75",
        "minTorque": 99,
        "preferredTorque": 200,
        "source": "Scan p.2"
      },
      {
        "size": "8",
        "bolts": "12",
        "boltSize": "0.88",
        "minTorque": 154,
        "preferredTorque": 320,
        "source": "Scan p.2"
      },
      {
        "size": "10",
        "bolts": "16",
        "boltSize": "1.00",
        "minTorque": 164,
        "preferredTorque": 490,
        "source": "Scan p.2"
      },
      {
        "size": "12",
        "bolts": "16",
        "boltSize": "1.13",
        "minTorque": 239,
        "preferredTorque": 710,
        "source": "Scan p.2"
      },
      {
        "size": "14",
        "bolts": "20",
        "boltSize": "1.13",
        "minTorque": 209,
        "preferredTorque": 710,
        "source": "Scan p.2"
      },
      {
        "size": "16",
        "bolts": "20",
        "boltSize": "1.25",
        "minTorque": 292,
        "preferredTorque": 1000,
        "source": "Scan p.2"
      },
      {
        "size": "18",
        "bolts": "24",
        "boltSize": "1.25",
        "minTorque": 330,
        "preferredTorque": 1000,
        "source": "Scan p.2"
      },
      {
        "size": "20",
        "bolts": "24",
        "boltSize": "1.25",
        "minTorque": 364,
        "preferredTorque": 1000,
        "source": "Scan p.2"
      },
      {
        "size": "24",
        "bolts": "24",
        "boltSize": "1.50",
        "minTorque": 497,
        "preferredTorque": 1600,
        "source": "Scan p.2"
      }
    ],
    "400": [
      {
        "size": "1/2",
        "bolts": "4",
        "boltSize": "0.50",
        "minTorque": "Contact Engineering",
        "preferredTorque": "Contact Engineering",
        "source": "Scan p.3"
      },
      {
        "size": "3/4",
        "bolts": "4",
        "boltSize": "0.63",
        "minTorque": "Contact Engineering",
        "preferredTorque": "Contact Engineering",
        "source": "Scan p.3"
      },
      {
        "size": "1",
        "bolts": "4",
        "boltSize": "0.63",
        "minTorque": "Contact Engineering",
        "preferredTorque": "Contact Engineering",
        "source": "Scan p.3"
      },
      {
        "size": "1-1/4",
        "bolts": "4",
        "boltSize": "0.63",
        "minTorque": "Contact Engineering",
        "preferredTorque": "Contact Engineering",
        "source": "Scan p.3"
      },
      {
        "size": "1-1/2",
        "bolts": "4",
        "boltSize": "0.75",
        "minTorque": "Contact Engineering",
        "preferredTorque": "Contact Engineering",
        "source": "Scan p.3"
      },
      {
        "size": "2",
        "bolts": "8",
        "boltSize": "0.63",
        "minTorque": "Contact Engineering",
        "preferredTorque": "Contact Engineering",
        "source": "Scan p.3"
      },
      {
        "size": "2-1/2",
        "bolts": "8",
        "boltSize": "0.75",
        "minTorque": "Contact Engineering",
        "preferredTorque": "Contact Engineering",
        "source": "Scan p.3"
      },
      {
        "size": "3",
        "bolts": "8",
        "boltSize": "0.75",
        "minTorque": "Contact Engineering",
        "preferredTorque": "Contact Engineering",
        "source": "Scan p.3"
      },
      {
        "size": "4",
        "bolts": "8",
        "boltSize": "0.88",
        "minTorque": "Contact Engineering",
        "preferredTorque": "Contact Engineering",
        "source": "Scan p.3"
      },
      {
        "size": "5",
        "bolts": "8",
        "boltSize": "0.88",
        "minTorque": "Contact Engineering",
        "preferredTorque": "Contact Engineering",
        "source": "Scan p.3"
      },
      {
        "size": "6",
        "bolts": "12",
        "boltSize": "0.88",
        "minTorque": "Contact Engineering",
        "preferredTorque": "Contact Engineering",
        "source": "Scan p.3"
      },
      {
        "size": "8",
        "bolts": "12",
        "boltSize": "1.00",
        "minTorque": "Contact Engineering",
        "preferredTorque": "Contact Engineering",
        "source": "Scan p.3"
      },
      {
        "size": "10",
        "bolts": "16",
        "boltSize": "1.13",
        "minTorque": "Contact Engineering",
        "preferredTorque": "Contact Engineering",
        "source": "Scan p.3"
      },
      {
        "size": "12",
        "bolts": "16",
        "boltSize": "1.25",
        "minTorque": "Contact Engineering",
        "preferredTorque": "Contact Engineering",
        "source": "Scan p.3"
      },
      {
        "size": "14",
        "bolts": "20",
        "boltSize": "1.25",
        "minTorque": "Contact Engineering",
        "preferredTorque": "Contact Engineering",
        "source": "Scan p.3"
      },
      {
        "size": "16",
        "bolts": "20",
        "boltSize": "1.38",
        "minTorque": "Contact Engineering",
        "preferredTorque": "Contact Engineering",
        "source": "Scan p.3"
      },
      {
        "size": "18",
        "bolts": "24",
        "boltSize": "1.38",
        "minTorque": "Contact Engineering",
        "preferredTorque": "Contact Engineering",
        "source": "Scan p.3"
      },
      {
        "size": "20",
        "bolts": "24",
        "boltSize": "1.50",
        "minTorque": "Contact Engineering",
        "preferredTorque": "Contact Engineering",
        "source": "Scan p.3"
      },
      {
        "size": "24",
        "bolts": "24",
        "boltSize": "1.75",
        "minTorque": "Contact Engineering",
        "preferredTorque": "Contact Engineering",
        "source": "Scan p.3"
      }
    ],
    "600": [
      {
        "size": "1/2",
        "bolts": "4",
        "boltSize": "0.50",
        "minTorque": "11",
        "preferredTorque": "37",
        "source": "Engineering 600# Graphonic"
      },
      {
        "size": "3/4",
        "bolts": "4",
        "boltSize": "0.63",
        "minTorque": "20",
        "preferredTorque": "67",
        "source": "Engineering 600# Graphonic"
      },
      {
        "size": "1",
        "bolts": "4",
        "boltSize": "0.63",
        "minTorque": "27",
        "preferredTorque": "89",
        "source": "Engineering 600# Graphonic"
      },
      {
        "size": "1-1/4",
        "bolts": "4",
        "boltSize": "0.63",
        "minTorque": "41",
        "preferredTorque": "120",
        "source": "Engineering 600# Graphonic"
      },
      {
        "size": "1-1/2",
        "bolts": "4",
        "boltSize": "0.75",
        "minTorque": "60",
        "preferredTorque": "200",
        "source": "Engineering 600# Graphonic"
      },
      {
        "size": "2",
        "bolts": "8",
        "boltSize": "0.63",
        "minTorque": "43",
        "preferredTorque": "120",
        "source": "Engineering 600# Graphonic"
      },
      {
        "size": "2-1/2",
        "bolts": "8",
        "boltSize": "0.75",
        "minTorque": "56",
        "preferredTorque": "188",
        "source": "Engineering 600# Graphonic"
      },
      {
        "size": "3",
        "bolts": "8",
        "boltSize": "0.75",
        "minTorque": "83",
        "preferredTorque": "200",
        "source": "Engineering 600# Graphonic"
      },
      {
        "size": "4",
        "bolts": "8",
        "boltSize": "0.88",
        "minTorque": "135",
        "preferredTorque": "320",
        "source": "Engineering 600# Graphonic"
      },
      {
        "size": "5",
        "bolts": "8",
        "boltSize": "1.00",
        "minTorque": "197",
        "preferredTorque": "490",
        "source": "Engineering 600# Graphonic"
      },
      {
        "size": "6",
        "bolts": "12",
        "boltSize": "1.00",
        "minTorque": "165",
        "preferredTorque": "490",
        "source": "Engineering 600# Graphonic"
      },
      {
        "size": "8",
        "bolts": "12",
        "boltSize": "1.13",
        "minTorque": "246",
        "preferredTorque": "710",
        "source": "Engineering 600# Graphonic"
      },
      {
        "size": "10",
        "bolts": "16",
        "boltSize": "1.25",
        "minTorque": "248",
        "preferredTorque": "828",
        "source": "Engineering 600# Graphonic"
      },
      {
        "size": "12",
        "bolts": "20",
        "boltSize": "1.25",
        "minTorque": "264",
        "preferredTorque": "880",
        "source": "Engineering 600# Graphonic"
      },
      {
        "size": "14",
        "bolts": "20",
        "boltSize": "1.38",
        "minTorque": "315",
        "preferredTorque": "1049",
        "source": "Engineering 600# Graphonic"
      },
      {
        "size": "16",
        "bolts": "20",
        "boltSize": "1.50",
        "minTorque": "386",
        "preferredTorque": "1286",
        "source": "Engineering 600# Graphonic"
      },
      {
        "size": "18",
        "bolts": "20",
        "boltSize": "1.63",
        "minTorque": "602",
        "preferredTorque": "2006",
        "source": "Engineering 600# Graphonic"
      },
      {
        "size": "20",
        "bolts": "24",
        "boltSize": "1.63",
        "minTorque": "553",
        "preferredTorque": "1843",
        "source": "Engineering 600# Graphonic"
      },
      {
        "size": "24",
        "bolts": "24",
        "boltSize": "1.88",
        "minTorque": "946",
        "preferredTorque": "3154",
        "source": "Engineering 600# Graphonic"
      }
    ]
  },
  "graphonicNote": "Graphonic * is the starred gasket style used by the team. Values are ft-lbs per bolt for ASME B16.5 raised-face flanges. Source: uploaded Scan.pdf Garlock Torque Tables pages 2 and 3, plus the engineering 600# Graphonic table. Use the job gasket manufacturer's latest instructions when they differ from this field reference. Contact Engineering entries are not numeric torque values and must not be substituted from another gasket style or flange class.",
  "paperGaskets": {
    "150": [
      {
        "flangeClass": "150",
        "size": "0.5",
        "displaySize": "1/2",
        "rfId": "0.84",
        "rfOd": "1.38",
        "area": "0.94",
        "bolts": "4",
        "boltSize": "0.50",
        "torque60": "60",
        "compForce": "7560",
        "maxStressAvail": "32134",
        "internalPressure": "<300",
        "minGasketStress": "4800",
        "minTorque": "9",
        "maxRecAvailStress": "15000",
        "preferredTorque": "28",
        "source": "Scan p.14"
      },
      {
        "flangeClass": "150",
        "size": "0.75",
        "displaySize": "3/4",
        "rfId": "1.06",
        "rfOd": "1.69",
        "area": "1.36",
        "bolts": "4",
        "boltSize": "0.50",
        "torque60": "60",
        "compForce": "7560",
        "maxStressAvail": "22235",
        "internalPressure": "<300",
        "minGasketStress": "4800",
        "minTorque": "13",
        "maxRecAvailStress": "15000",
        "preferredTorque": "40",
        "source": "Scan p.14"
      },
      {
        "flangeClass": "150",
        "size": "1",
        "displaySize": "1",
        "rfId": "1.31",
        "rfOd": "2.00",
        "area": "1.79",
        "bolts": "4",
        "boltSize": "0.50",
        "torque60": "60",
        "compForce": "7560",
        "maxStressAvail": "16867",
        "internalPressure": "<300",
        "minGasketStress": "4800",
        "minTorque": "17",
        "maxRecAvailStress": "15000",
        "preferredTorque": "53",
        "source": "Scan p.14"
      },
      {
        "flangeClass": "150",
        "size": "1.25",
        "displaySize": "1-1/4",
        "rfId": "1.66",
        "rfOd": "2.50",
        "area": "2.74",
        "bolts": "4",
        "boltSize": "0.50",
        "torque60": "60",
        "compForce": "7560",
        "maxStressAvail": "11024",
        "internalPressure": "<300",
        "minGasketStress": "4800",
        "minTorque": "26",
        "maxRecAvailStress": "11024",
        "preferredTorque": "60",
        "source": "Scan p.14"
      },
      {
        "flangeClass": "150",
        "size": "1.5",
        "displaySize": "1-1/2",
        "rfId": "1.91",
        "rfOd": "2.88",
        "area": "3.65",
        "bolts": "4",
        "boltSize": "0.50",
        "torque60": "60",
        "compForce": "7560",
        "maxStressAvail": "8291",
        "internalPressure": "<300",
        "minGasketStress": "4800",
        "minTorque": "35",
        "maxRecAvailStress": "8291",
        "preferredTorque": "60",
        "source": "Scan p.14"
      },
      {
        "flangeClass": "150",
        "size": "2",
        "displaySize": "2",
        "rfId": "2.38",
        "rfOd": "3.62",
        "area": "5.84",
        "bolts": "4",
        "boltSize": "0.63",
        "torque60": "120",
        "compForce": "12120",
        "maxStressAvail": "8301",
        "internalPressure": "<300",
        "minGasketStress": "4800",
        "minTorque": "69",
        "maxRecAvailStress": "8301",
        "preferredTorque": "120",
        "source": "Scan p.14"
      },
      {
        "flangeClass": "150",
        "size": "2.5",
        "displaySize": "2-1/2",
        "rfId": "2.88",
        "rfOd": "4.12",
        "area": "6.81",
        "bolts": "4",
        "boltSize": "0.63",
        "torque60": "120",
        "compForce": "12120",
        "maxStressAvail": "7115",
        "internalPressure": "<300",
        "minGasketStress": "4800",
        "minTorque": "81",
        "maxRecAvailStress": "7115",
        "preferredTorque": "120",
        "source": "Scan p.14"
      },
      {
        "flangeClass": "150",
        "size": "3",
        "displaySize": "3",
        "rfId": "3.50",
        "rfOd": "5.00",
        "area": "10.01",
        "bolts": "4",
        "boltSize": "0.63",
        "torque60": "120",
        "compForce": "12120",
        "maxStressAvail": "4844",
        "internalPressure": "<300",
        "minGasketStress": "4800",
        "minTorque": "119",
        "maxRecAvailStress": "4844",
        "preferredTorque": "120",
        "source": "Scan p.14"
      },
      {
        "flangeClass": "150",
        "size": "3.5",
        "displaySize": "3-1/2",
        "rfId": "4.00",
        "rfOd": "5.50",
        "area": "11.19",
        "bolts": "8",
        "boltSize": "0.63",
        "torque60": "120",
        "compForce": "12120",
        "maxStressAvail": "8668",
        "internalPressure": "<300",
        "minGasketStress": "4800",
        "minTorque": "66",
        "maxRecAvailStress": "8668",
        "preferredTorque": "120",
        "source": "Scan p.14"
      },
      {
        "flangeClass": "150",
        "size": "4",
        "displaySize": "4",
        "rfId": "4.50",
        "rfOd": "6.19",
        "area": "14.18",
        "bolts": "8",
        "boltSize": "0.63",
        "torque60": "120",
        "compForce": "12120",
        "maxStressAvail": "6837",
        "internalPressure": "<300",
        "minGasketStress": "4800",
        "minTorque": "84",
        "maxRecAvailStress": "6837",
        "preferredTorque": "120",
        "source": "Scan p.14"
      },
      {
        "flangeClass": "150",
        "size": "5",
        "displaySize": "5",
        "rfId": "5.56",
        "rfOd": "7.31",
        "area": "17.68",
        "bolts": "8",
        "boltSize": "0.75",
        "torque60": "200",
        "compForce": "18120",
        "maxStressAvail": "8199",
        "internalPressure": "<300",
        "minGasketStress": "4800",
        "minTorque": "117",
        "maxRecAvailStress": "8199",
        "preferredTorque": "200",
        "source": "Scan p.14"
      },
      {
        "flangeClass": "150",
        "size": "6",
        "displaySize": "6",
        "rfId": "6.62",
        "rfOd": "8.50",
        "area": "22.31",
        "bolts": "8",
        "boltSize": "0.75",
        "torque60": "200",
        "compForce": "18120",
        "maxStressAvail": "6496",
        "internalPressure": "<300",
        "minGasketStress": "4800",
        "minTorque": "148",
        "maxRecAvailStress": "6496",
        "preferredTorque": "200",
        "source": "Scan p.14"
      },
      {
        "flangeClass": "150",
        "size": "8",
        "displaySize": "8",
        "rfId": "8.62",
        "rfOd": "10.62",
        "area": "30.21",
        "bolts": "8",
        "boltSize": "0.75",
        "torque60": "200",
        "compForce": "18120",
        "maxStressAvail": "4799",
        "internalPressure": "<300",
        "minGasketStress": "4800",
        "minTorque": "200",
        "maxRecAvailStress": "4799",
        "preferredTorque": "200",
        "source": "Scan p.14"
      },
      {
        "flangeClass": "150",
        "size": "10",
        "displaySize": "10",
        "rfId": "10.75",
        "rfOd": "12.75",
        "area": "36.90",
        "bolts": "12",
        "boltSize": "0.88",
        "torque60": "320",
        "compForce": "25140",
        "maxStressAvail": "8177",
        "internalPressure": "<300",
        "minGasketStress": "4800",
        "minTorque": "186",
        "maxRecAvailStress": "8177",
        "preferredTorque": "320",
        "source": "Scan p.14"
      },
      {
        "flangeClass": "150",
        "size": "12",
        "displaySize": "12",
        "rfId": "12.75",
        "rfOd": "15.00",
        "area": "49.01",
        "bolts": "12",
        "boltSize": "0.88",
        "torque60": "320",
        "compForce": "25140",
        "maxStressAvail": "6155",
        "internalPressure": "<300",
        "minGasketStress": "4800",
        "minTorque": "250",
        "maxRecAvailStress": "6155",
        "preferredTorque": "320",
        "source": "Scan p.14"
      },
      {
        "flangeClass": "150",
        "size": "14",
        "displaySize": "14",
        "rfId": "14.00",
        "rfOd": "16.25",
        "area": "53.43",
        "bolts": "12",
        "boltSize": "1.00",
        "torque60": "490",
        "compForce": "33060",
        "maxStressAvail": "7425",
        "internalPressure": "<300",
        "minGasketStress": "4800",
        "minTorque": "317",
        "maxRecAvailStress": "7425",
        "preferredTorque": "490",
        "source": "Scan p.14"
      },
      {
        "flangeClass": "150",
        "size": "16",
        "displaySize": "16",
        "rfId": "16.00",
        "rfOd": "18.50",
        "area": "67.71",
        "bolts": "16",
        "boltSize": "1.00",
        "torque60": "490",
        "compForce": "33060",
        "maxStressAvail": "7813",
        "internalPressure": "<300",
        "minGasketStress": "4800",
        "minTorque": "301",
        "maxRecAvailStress": "7813",
        "preferredTorque": "490",
        "source": "Scan p.14"
      },
      {
        "flangeClass": "150",
        "size": "18",
        "displaySize": "18",
        "rfId": "18.00",
        "rfOd": "21.00",
        "area": "91.85",
        "bolts": "16",
        "boltSize": "1.13",
        "torque60": "710",
        "compForce": "43680",
        "maxStressAvail": "7609",
        "internalPressure": "<300",
        "minGasketStress": "4800",
        "minTorque": "448",
        "maxRecAvailStress": "7609",
        "preferredTorque": "710",
        "source": "Scan p.14"
      },
      {
        "flangeClass": "150",
        "size": "20",
        "displaySize": "20",
        "rfId": "20.00",
        "rfOd": "23.00",
        "area": "101.27",
        "bolts": "20",
        "boltSize": "1.13",
        "torque60": "710",
        "compForce": "43680",
        "maxStressAvail": "8627",
        "internalPressure": "<300",
        "minGasketStress": "4800",
        "minTorque": "395",
        "maxRecAvailStress": "8627",
        "preferredTorque": "710",
        "source": "Scan p.14"
      },
      {
        "flangeClass": "150",
        "size": "24",
        "displaySize": "24",
        "rfId": "24.00",
        "rfOd": "27.25",
        "area": "130.75",
        "bolts": "20",
        "boltSize": "1.25",
        "torque60": "1000",
        "compForce": "55740",
        "maxStressAvail": "8526",
        "internalPressure": "<300",
        "minGasketStress": "4800",
        "minTorque": "563",
        "maxRecAvailStress": "8526",
        "preferredTorque": "1000",
        "source": "Scan p.14"
      }
    ],
    "300": [
      {
        "flangeClass": "300",
        "size": "0.5",
        "displaySize": "1/2",
        "rfId": "0.84",
        "rfOd": "1.38",
        "area": "0.94",
        "bolts": "4",
        "boltSize": "0.50",
        "torque60": "60",
        "compForce": "7560",
        "maxStressAvail": "32134",
        "internalPressure": "<800",
        "minGasketStress": "6200",
        "minTorque": "12",
        "maxRecAvailStress": "15000",
        "preferredTorque": "28",
        "source": "Scan p.13"
      },
      {
        "flangeClass": "300",
        "size": "0.75",
        "displaySize": "3/4",
        "rfId": "1.06",
        "rfOd": "1.69",
        "area": "1.36",
        "bolts": "4",
        "boltSize": "0.63",
        "torque60": "120",
        "compForce": "12120",
        "maxStressAvail": "35647",
        "internalPressure": "<800",
        "minGasketStress": "6200",
        "minTorque": "21",
        "maxRecAvailStress": "15000",
        "preferredTorque": "51",
        "source": "Scan p.13"
      },
      {
        "flangeClass": "300",
        "size": "1",
        "displaySize": "1",
        "rfId": "1.31",
        "rfOd": "2.00",
        "area": "1.79",
        "bolts": "4",
        "boltSize": "0.63",
        "torque60": "120",
        "compForce": "12120",
        "maxStressAvail": "27041",
        "internalPressure": "<800",
        "minGasketStress": "6400",
        "minTorque": "28",
        "maxRecAvailStress": "15000",
        "preferredTorque": "67",
        "source": "Scan p.13"
      },
      {
        "flangeClass": "300",
        "size": "1.25",
        "displaySize": "1-1/4",
        "rfId": "1.66",
        "rfOd": "2.50",
        "area": "2.74",
        "bolts": "4",
        "boltSize": "0.63",
        "torque60": "120",
        "compForce": "12120",
        "maxStressAvail": "17673",
        "internalPressure": "<800",
        "minGasketStress": "6400",
        "minTorque": "43",
        "maxRecAvailStress": "15000",
        "preferredTorque": "102",
        "source": "Scan p.13"
      },
      {
        "flangeClass": "300",
        "size": "1.5",
        "displaySize": "1-1/2",
        "rfId": "1.91",
        "rfOd": "2.88",
        "area": "3.65",
        "bolts": "4",
        "boltSize": "0.75",
        "torque60": "200",
        "compForce": "18120",
        "maxStressAvail": "19872",
        "internalPressure": "<800",
        "minGasketStress": "6400",
        "minTorque": "64",
        "maxRecAvailStress": "15000",
        "preferredTorque": "151",
        "source": "Scan p.13"
      },
      {
        "flangeClass": "300",
        "size": "2",
        "displaySize": "2",
        "rfId": "2.38",
        "rfOd": "3.62",
        "area": "5.84",
        "bolts": "8",
        "boltSize": "0.63",
        "torque60": "120",
        "compForce": "12120",
        "maxStressAvail": "16602",
        "internalPressure": "<800",
        "minGasketStress": "6400",
        "minTorque": "46",
        "maxRecAvailStress": "15000",
        "preferredTorque": "108",
        "source": "Scan p.13"
      },
      {
        "flangeClass": "300",
        "size": "2.5",
        "displaySize": "2-1/2",
        "rfId": "2.88",
        "rfOd": "4.12",
        "area": "6.81",
        "bolts": "8",
        "boltSize": "0.75",
        "torque60": "200",
        "compForce": "18120",
        "maxStressAvail": "21274",
        "internalPressure": "<800",
        "minGasketStress": "6400",
        "minTorque": "60",
        "maxRecAvailStress": "15000",
        "preferredTorque": "141",
        "source": "Scan p.13"
      },
      {
        "flangeClass": "300",
        "size": "3",
        "displaySize": "3",
        "rfId": "3.50",
        "rfOd": "5.00",
        "area": "10.01",
        "bolts": "8",
        "boltSize": "0.75",
        "torque60": "200",
        "compForce": "18120",
        "maxStressAvail": "14483",
        "internalPressure": "<800",
        "minGasketStress": "6400",
        "minTorque": "88",
        "maxRecAvailStress": "14483",
        "preferredTorque": "200",
        "source": "Scan p.13"
      },
      {
        "flangeClass": "300",
        "size": "3.5",
        "displaySize": "3-1/2",
        "rfId": "4.00",
        "rfOd": "5.50",
        "area": "11.19",
        "bolts": "8",
        "boltSize": "0.75",
        "torque60": "200",
        "compForce": "18120",
        "maxStressAvail": "12959",
        "internalPressure": "<800",
        "minGasketStress": "6400",
        "minTorque": "99",
        "maxRecAvailStress": "12959",
        "preferredTorque": "200",
        "source": "Scan p.13"
      },
      {
        "flangeClass": "300",
        "size": "4",
        "displaySize": "4",
        "rfId": "4.50",
        "rfOd": "6.19",
        "area": "14.18",
        "bolts": "8",
        "boltSize": "0.75",
        "torque60": "200",
        "compForce": "18120",
        "maxStressAvail": "10221",
        "internalPressure": "<800",
        "minGasketStress": "6400",
        "minTorque": "125",
        "maxRecAvailStress": "10221",
        "preferredTorque": "200",
        "source": "Scan p.13"
      },
      {
        "flangeClass": "300",
        "size": "5",
        "displaySize": "5",
        "rfId": "5.56",
        "rfOd": "7.31",
        "area": "17.68",
        "bolts": "8",
        "boltSize": "0.75",
        "torque60": "200",
        "compForce": "18120",
        "maxStressAvail": "8199",
        "internalPressure": "<800",
        "minGasketStress": "6400",
        "minTorque": "156",
        "maxRecAvailStress": "8199",
        "preferredTorque": "200",
        "source": "Scan p.13"
      },
      {
        "flangeClass": "300",
        "size": "6",
        "displaySize": "6",
        "rfId": "6.62",
        "rfOd": "8.50",
        "area": "22.31",
        "bolts": "12",
        "boltSize": "0.75",
        "torque60": "200",
        "compForce": "18120",
        "maxStressAvail": "9745",
        "internalPressure": "<800",
        "minGasketStress": "6400",
        "minTorque": "131",
        "maxRecAvailStress": "9745",
        "preferredTorque": "200",
        "source": "Scan p.13"
      },
      {
        "flangeClass": "300",
        "size": "8",
        "displaySize": "8",
        "rfId": "8.62",
        "rfOd": "10.62",
        "area": "30.21",
        "bolts": "12",
        "boltSize": "0.88",
        "torque60": "320",
        "compForce": "25140",
        "maxStressAvail": "9987",
        "internalPressure": "<800",
        "minGasketStress": "6400",
        "minTorque": "205",
        "maxRecAvailStress": "9987",
        "preferredTorque": "320",
        "source": "Scan p.13"
      },
      {
        "flangeClass": "300",
        "size": "10",
        "displaySize": "10",
        "rfId": "10.75",
        "rfOd": "12.75",
        "area": "36.90",
        "bolts": "16",
        "boltSize": "1.00",
        "torque60": "490",
        "compForce": "33060",
        "maxStressAvail": "14337",
        "internalPressure": "<800",
        "minGasketStress": "6400",
        "minTorque": "219",
        "maxRecAvailStress": "14337",
        "preferredTorque": "490",
        "source": "Scan p.13"
      },
      {
        "flangeClass": "300",
        "size": "12",
        "displaySize": "12",
        "rfId": "12.75",
        "rfOd": "15.00",
        "area": "49.01",
        "bolts": "16",
        "boltSize": "1.13",
        "torque60": "710",
        "compForce": "43680",
        "maxStressAvail": "14259",
        "internalPressure": "<800",
        "minGasketStress": "6400",
        "minTorque": "319",
        "maxRecAvailStress": "14259",
        "preferredTorque": "710",
        "source": "Scan p.13"
      },
      {
        "flangeClass": "300",
        "size": "14",
        "displaySize": "14",
        "rfId": "14.00",
        "rfOd": "16.25",
        "area": "53.43",
        "bolts": "20",
        "boltSize": "1.13",
        "torque60": "710",
        "compForce": "43680",
        "maxStressAvail": "16351",
        "internalPressure": "<800",
        "minGasketStress": "6600",
        "minTorque": "287",
        "maxRecAvailStress": "15000",
        "preferredTorque": "652",
        "source": "Scan p.13"
      },
      {
        "flangeClass": "300",
        "size": "16",
        "displaySize": "16",
        "rfId": "16.00",
        "rfOd": "18.50",
        "area": "67.71",
        "bolts": "20",
        "boltSize": "1.25",
        "torque60": "1000",
        "compForce": "55740",
        "maxStressAvail": "16465",
        "internalPressure": "<800",
        "minGasketStress": "6600",
        "minTorque": "401",
        "maxRecAvailStress": "15000",
        "preferredTorque": "912",
        "source": "Scan p.13"
      },
      {
        "flangeClass": "300",
        "size": "18",
        "displaySize": "18",
        "rfId": "18.00",
        "rfOd": "21.00",
        "area": "91.85",
        "bolts": "24",
        "boltSize": "1.25",
        "torque60": "1000",
        "compForce": "55740",
        "maxStressAvail": "14565",
        "internalPressure": "<800",
        "minGasketStress": "6400",
        "minTorque": "439",
        "maxRecAvailStress": "14565",
        "preferredTorque": "1000",
        "source": "Scan p.13"
      },
      {
        "flangeClass": "300",
        "size": "20",
        "displaySize": "20",
        "rfId": "20.00",
        "rfOd": "23.00",
        "area": "101.27",
        "bolts": "24",
        "boltSize": "1.25",
        "torque60": "1000",
        "compForce": "55740",
        "maxStressAvail": "13210",
        "internalPressure": "<800",
        "minGasketStress": "6400",
        "minTorque": "484",
        "maxRecAvailStress": "13210",
        "preferredTorque": "1000",
        "source": "Scan p.13"
      },
      {
        "flangeClass": "300",
        "size": "24",
        "displaySize": "24",
        "rfId": "24.00",
        "rfOd": "27.25",
        "area": "130.75",
        "bolts": "24",
        "boltSize": "1.50",
        "torque60": "1600",
        "compForce": "84300",
        "maxStressAvail": "15474",
        "internalPressure": "<800",
        "minGasketStress": "6400",
        "minTorque": "662",
        "maxRecAvailStress": "15000",
        "preferredTorque": "1552",
        "source": "Scan p.13"
      }
    ],
    "400": [
      {
        "flangeClass": "400",
        "size": "0.5",
        "displaySize": "1/2",
        "rfId": "0.84",
        "rfOd": "1.38",
        "area": "0.94",
        "bolts": "4",
        "boltSize": "0.50",
        "torque60": "60",
        "compForce": "7560",
        "maxStressAvail": "32134",
        "internalPressure": "<1000",
        "minGasketStress": "7200",
        "minTorque": "13",
        "maxRecAvailStress": "15000",
        "preferredTorque": "28",
        "source": "Scan p.12"
      },
      {
        "flangeClass": "400",
        "size": "0.75",
        "displaySize": "3/4",
        "rfId": "1.06",
        "rfOd": "1.69",
        "area": "1.36",
        "bolts": "4",
        "boltSize": "0.63",
        "torque60": "120",
        "compForce": "12120",
        "maxStressAvail": "35647",
        "internalPressure": "<1000",
        "minGasketStress": "7200",
        "minTorque": "24",
        "maxRecAvailStress": "15000",
        "preferredTorque": "51",
        "source": "Scan p.12"
      },
      {
        "flangeClass": "400",
        "size": "1",
        "displaySize": "1",
        "rfId": "1.31",
        "rfOd": "2.00",
        "area": "1.79",
        "bolts": "4",
        "boltSize": "0.63",
        "torque60": "120",
        "compForce": "12120",
        "maxStressAvail": "27041",
        "internalPressure": "<1000",
        "minGasketStress": "7400",
        "minTorque": "33",
        "maxRecAvailStress": "15000",
        "preferredTorque": "67",
        "source": "Scan p.12"
      },
      {
        "flangeClass": "400",
        "size": "1.25",
        "displaySize": "1-1/4",
        "rfId": "1.66",
        "rfOd": "2.50",
        "area": "2.74",
        "bolts": "4",
        "boltSize": "0.63",
        "torque60": "120",
        "compForce": "12120",
        "maxStressAvail": "17673",
        "internalPressure": "<1000",
        "minGasketStress": "7400",
        "minTorque": "50",
        "maxRecAvailStress": "15000",
        "preferredTorque": "102",
        "source": "Scan p.12"
      },
      {
        "flangeClass": "400",
        "size": "1.5",
        "displaySize": "1-1/2",
        "rfId": "1.91",
        "rfOd": "2.88",
        "area": "3.65",
        "bolts": "4",
        "boltSize": "0.75",
        "torque60": "200",
        "compForce": "18120",
        "maxStressAvail": "19872",
        "internalPressure": "<1000",
        "minGasketStress": "7400",
        "minTorque": "74",
        "maxRecAvailStress": "15000",
        "preferredTorque": "151",
        "source": "Scan p.12"
      },
      {
        "flangeClass": "400",
        "size": "2",
        "displaySize": "2",
        "rfId": "2.38",
        "rfOd": "3.62",
        "area": "5.84",
        "bolts": "8",
        "boltSize": "0.63",
        "torque60": "120",
        "compForce": "12120",
        "maxStressAvail": "16602",
        "internalPressure": "<1000",
        "minGasketStress": "7400",
        "minTorque": "53",
        "maxRecAvailStress": "15000",
        "preferredTorque": "108",
        "source": "Scan p.12"
      },
      {
        "flangeClass": "400",
        "size": "2.5",
        "displaySize": "2-1/2",
        "rfId": "2.88",
        "rfOd": "4.12",
        "area": "6.81",
        "bolts": "8",
        "boltSize": "0.75",
        "torque60": "200",
        "compForce": "18120",
        "maxStressAvail": "21274",
        "internalPressure": "<1000",
        "minGasketStress": "7400",
        "minTorque": "70",
        "maxRecAvailStress": "15000",
        "preferredTorque": "141",
        "source": "Scan p.12"
      },
      {
        "flangeClass": "400",
        "size": "3",
        "displaySize": "3",
        "rfId": "3.50",
        "rfOd": "5.00",
        "area": "10.01",
        "bolts": "8",
        "boltSize": "0.75",
        "torque60": "200",
        "compForce": "18120",
        "maxStressAvail": "14483",
        "internalPressure": "<1000",
        "minGasketStress": "7400",
        "minTorque": "102",
        "maxRecAvailStress": "14483",
        "preferredTorque": "200",
        "source": "Scan p.12"
      },
      {
        "flangeClass": "400",
        "size": "3.5",
        "displaySize": "3-1/2",
        "rfId": "4.00",
        "rfOd": "5.50",
        "area": "11.19",
        "bolts": "8",
        "boltSize": "0.88",
        "torque60": "320",
        "compForce": "25140",
        "maxStressAvail": "17979",
        "internalPressure": "<1000",
        "minGasketStress": "7400",
        "minTorque": "132",
        "maxRecAvailStress": "15000",
        "preferredTorque": "267",
        "source": "Scan p.12"
      },
      {
        "flangeClass": "400",
        "size": "4",
        "displaySize": "4",
        "rfId": "4.50",
        "rfOd": "6.19",
        "area": "14.18",
        "bolts": "8",
        "boltSize": "0.88",
        "torque60": "320",
        "compForce": "25140",
        "maxStressAvail": "14181",
        "internalPressure": "<1000",
        "minGasketStress": "7400",
        "minTorque": "167",
        "maxRecAvailStress": "14181",
        "preferredTorque": "320",
        "source": "Scan p.12"
      },
      {
        "flangeClass": "400",
        "size": "5",
        "displaySize": "5",
        "rfId": "5.56",
        "rfOd": "7.31",
        "area": "17.68",
        "bolts": "8",
        "boltSize": "0.88",
        "torque60": "320",
        "compForce": "25140",
        "maxStressAvail": "11375",
        "internalPressure": "<1000",
        "minGasketStress": "7400",
        "minTorque": "208",
        "maxRecAvailStress": "11375",
        "preferredTorque": "320",
        "source": "Scan p.12"
      },
      {
        "flangeClass": "400",
        "size": "6",
        "displaySize": "6",
        "rfId": "6.62",
        "rfOd": "8.50",
        "area": "22.31",
        "bolts": "12",
        "boltSize": "0.88",
        "torque60": "320",
        "compForce": "25140",
        "maxStressAvail": "13520",
        "internalPressure": "<1000",
        "minGasketStress": "7400",
        "minTorque": "175",
        "maxRecAvailStress": "13520",
        "preferredTorque": "320",
        "source": "Scan p.12"
      },
      {
        "flangeClass": "400",
        "size": "8",
        "displaySize": "8",
        "rfId": "8.62",
        "rfOd": "10.62",
        "area": "30.21",
        "bolts": "12",
        "boltSize": "1.00",
        "torque60": "490",
        "compForce": "33060",
        "maxStressAvail": "13133",
        "internalPressure": "<1000",
        "minGasketStress": "7400",
        "minTorque": "276",
        "maxRecAvailStress": "13133",
        "preferredTorque": "490",
        "source": "Scan p.12"
      },
      {
        "flangeClass": "400",
        "size": "10",
        "displaySize": "10",
        "rfId": "10.75",
        "rfOd": "12.75",
        "area": "36.90",
        "bolts": "16",
        "boltSize": "1.13",
        "torque60": "710",
        "compForce": "43680",
        "maxStressAvail": "18942",
        "internalPressure": "<1000",
        "minGasketStress": "7400",
        "minTorque": "277",
        "maxRecAvailStress": "15000",
        "preferredTorque": "562",
        "source": "Scan p.12"
      },
      {
        "flangeClass": "400",
        "size": "12",
        "displaySize": "12",
        "rfId": "12.75",
        "rfOd": "15.00",
        "area": "49.01",
        "bolts": "16",
        "boltSize": "1.25",
        "torque60": "1000",
        "compForce": "55740",
        "maxStressAvail": "18196",
        "internalPressure": "<1000",
        "minGasketStress": "7400",
        "minTorque": "407",
        "maxRecAvailStress": "15000",
        "preferredTorque": "824",
        "source": "Scan p.12"
      },
      {
        "flangeClass": "400",
        "size": "14",
        "displaySize": "14",
        "rfId": "14.00",
        "rfOd": "16.25",
        "area": "53.43",
        "bolts": "20",
        "boltSize": "1.25",
        "torque60": "1000",
        "compForce": "55740",
        "maxStressAvail": "20865",
        "internalPressure": "<1000",
        "minGasketStress": "7600",
        "minTorque": "364",
        "maxRecAvailStress": "15000",
        "preferredTorque": "719",
        "source": "Scan p.12"
      },
      {
        "flangeClass": "400",
        "size": "16",
        "displaySize": "16",
        "rfId": "16.00",
        "rfOd": "18.50",
        "area": "67.71",
        "bolts": "20",
        "boltSize": "1.38",
        "torque60": "1360",
        "compForce": "69300",
        "maxStressAvail": "20471",
        "internalPressure": "<1000",
        "minGasketStress": "7600",
        "minTorque": "505",
        "maxRecAvailStress": "15000",
        "preferredTorque": "997",
        "source": "Scan p.12"
      },
      {
        "flangeClass": "400",
        "size": "18",
        "displaySize": "18",
        "rfId": "18.00",
        "rfOd": "21.00",
        "area": "91.85",
        "bolts": "24",
        "boltSize": "1.38",
        "torque60": "1360",
        "compForce": "69300",
        "maxStressAvail": "18109",
        "internalPressure": "<1000",
        "minGasketStress": "7400",
        "minTorque": "556",
        "maxRecAvailStress": "15000",
        "preferredTorque": "1127",
        "source": "Scan p.12"
      },
      {
        "flangeClass": "400",
        "size": "20",
        "displaySize": "20",
        "rfId": "20.00",
        "rfOd": "23.00",
        "area": "101.27",
        "bolts": "24",
        "boltSize": "1.50",
        "torque60": "1600",
        "compForce": "84300",
        "maxStressAvail": "19979",
        "internalPressure": "<1000",
        "minGasketStress": "7400",
        "minTorque": "593",
        "maxRecAvailStress": "15000",
        "preferredTorque": "1201",
        "source": "Scan p.12"
      },
      {
        "flangeClass": "400",
        "size": "24",
        "displaySize": "24",
        "rfId": "24.00",
        "rfOd": "27.25",
        "area": "130.75",
        "bolts": "24",
        "boltSize": "1.75",
        "torque60": "3000",
        "compForce": "118800",
        "maxStressAvail": "21806",
        "internalPressure": "<1000",
        "minGasketStress": "7400",
        "minTorque": "1018",
        "maxRecAvailStress": "15000",
        "preferredTorque": "2064",
        "source": "Scan p.12"
      }
    ],
    "600": [
      {
        "flangeClass": "600",
        "size": "0.5",
        "displaySize": "1/2",
        "rfId": "0.84",
        "rfOd": "1.38",
        "area": "0.94",
        "bolts": "4",
        "boltSize": "0.50",
        "torque60": "60",
        "compForce": "7560",
        "maxStressAvail": "32134",
        "internalPressure": "<1500",
        "minGasketStress": "9400",
        "minTorque": "18",
        "maxRecAvailStress": "15000",
        "preferredTorque": "28",
        "source": "Scan p.11"
      },
      {
        "flangeClass": "600",
        "size": "0.75",
        "displaySize": "3/4",
        "rfId": "1.06",
        "rfOd": "1.69",
        "area": "1.36",
        "bolts": "4",
        "boltSize": "0.63",
        "torque60": "120",
        "compForce": "12120",
        "maxStressAvail": "35647",
        "internalPressure": "<1500",
        "minGasketStress": "9400",
        "minTorque": "32",
        "maxRecAvailStress": "15000",
        "preferredTorque": "50",
        "source": "Scan p.11"
      },
      {
        "flangeClass": "600",
        "size": "1",
        "displaySize": "1",
        "rfId": "1.31",
        "rfOd": "2.00",
        "area": "1.79",
        "bolts": "4",
        "boltSize": "0.63",
        "torque60": "120",
        "compForce": "12120",
        "maxStressAvail": "27041",
        "internalPressure": "<1500",
        "minGasketStress": "9400",
        "minTorque": "42",
        "maxRecAvailStress": "15000",
        "preferredTorque": "67",
        "source": "Scan p.11"
      },
      {
        "flangeClass": "600",
        "size": "1.25",
        "displaySize": "1-1/4",
        "rfId": "1.66",
        "rfOd": "2.50",
        "area": "2.74",
        "bolts": "4",
        "boltSize": "0.63",
        "torque60": "120",
        "compForce": "12120",
        "maxStressAvail": "17673",
        "internalPressure": "<1500",
        "minGasketStress": "9400",
        "minTorque": "64",
        "maxRecAvailStress": "15000",
        "preferredTorque": "102",
        "source": "Scan p.11"
      },
      {
        "flangeClass": "600",
        "size": "1.5",
        "displaySize": "1-1/2",
        "rfId": "1.91",
        "rfOd": "2.88",
        "area": "3.65",
        "bolts": "4",
        "boltSize": "0.75",
        "torque60": "200",
        "compForce": "18120",
        "maxStressAvail": "19872",
        "internalPressure": "<1500",
        "minGasketStress": "9400",
        "minTorque": "95",
        "maxRecAvailStress": "15000",
        "preferredTorque": "151",
        "source": "Scan p.11"
      },
      {
        "flangeClass": "600",
        "size": "2",
        "displaySize": "2",
        "rfId": "2.38",
        "rfOd": "3.62",
        "area": "5.84",
        "bolts": "8",
        "boltSize": "0.63",
        "torque60": "120",
        "compForce": "12120",
        "maxStressAvail": "16602",
        "internalPressure": "<1500",
        "minGasketStress": "9400",
        "minTorque": "68",
        "maxRecAvailStress": "15000",
        "preferredTorque": "108",
        "source": "Scan p.11"
      },
      {
        "flangeClass": "600",
        "size": "2.5",
        "displaySize": "2-1/2",
        "rfId": "2.88",
        "rfOd": "4.12",
        "area": "6.81",
        "bolts": "8",
        "boltSize": "0.75",
        "torque60": "200",
        "compForce": "18120",
        "maxStressAvail": "21274",
        "internalPressure": "<1500",
        "minGasketStress": "9400",
        "minTorque": "88",
        "maxRecAvailStress": "15000",
        "preferredTorque": "141",
        "source": "Scan p.11"
      },
      {
        "flangeClass": "600",
        "size": "3",
        "displaySize": "3",
        "rfId": "3.50",
        "rfOd": "5.00",
        "area": "10.01",
        "bolts": "8",
        "boltSize": "0.75",
        "torque60": "200",
        "compForce": "18120",
        "maxStressAvail": "14483",
        "internalPressure": "<1500",
        "minGasketStress": "9400",
        "minTorque": "130",
        "maxRecAvailStress": "14483",
        "preferredTorque": "200",
        "source": "Scan p.11"
      },
      {
        "flangeClass": "600",
        "size": "3.5",
        "displaySize": "3-1/2",
        "rfId": "4.00",
        "rfOd": "5.50",
        "area": "11.19",
        "bolts": "8",
        "boltSize": "0.88",
        "torque60": "320",
        "compForce": "25140",
        "maxStressAvail": "17979",
        "internalPressure": "<1500",
        "minGasketStress": "9400",
        "minTorque": "167",
        "maxRecAvailStress": "15000",
        "preferredTorque": "267",
        "source": "Scan p.11"
      },
      {
        "flangeClass": "600",
        "size": "4",
        "displaySize": "4",
        "rfId": "4.50",
        "rfOd": "6.19",
        "area": "14.18",
        "bolts": "8",
        "boltSize": "0.88",
        "torque60": "320",
        "compForce": "25140",
        "maxStressAvail": "14181",
        "internalPressure": "<1500",
        "minGasketStress": "9400",
        "minTorque": "212",
        "maxRecAvailStress": "14181",
        "preferredTorque": "320",
        "source": "Scan p.11"
      },
      {
        "flangeClass": "600",
        "size": "5",
        "displaySize": "5",
        "rfId": "5.56",
        "rfOd": "7.31",
        "area": "17.68",
        "bolts": "8",
        "boltSize": "1.00",
        "torque60": "490",
        "compForce": "33060",
        "maxStressAvail": "14959",
        "internalPressure": "<1500",
        "minGasketStress": "9400",
        "minTorque": "308",
        "maxRecAvailStress": "14959",
        "preferredTorque": "490",
        "source": "Scan p.11"
      },
      {
        "flangeClass": "600",
        "size": "6",
        "displaySize": "6",
        "rfId": "6.62",
        "rfOd": "8.50",
        "area": "22.31",
        "bolts": "12",
        "boltSize": "1.00",
        "torque60": "490",
        "compForce": "33060",
        "maxStressAvail": "17779",
        "internalPressure": "<1500",
        "minGasketStress": "9400",
        "minTorque": "259",
        "maxRecAvailStress": "15000",
        "preferredTorque": "413",
        "source": "Scan p.11"
      },
      {
        "flangeClass": "600",
        "size": "8",
        "displaySize": "8",
        "rfId": "8.62",
        "rfOd": "10.62",
        "area": "30.21",
        "bolts": "12",
        "boltSize": "1.13",
        "torque60": "710",
        "compForce": "43680",
        "maxStressAvail": "17352",
        "internalPressure": "<1500",
        "minGasketStress": "9400",
        "minTorque": "385",
        "maxRecAvailStress": "15000",
        "preferredTorque": "614",
        "source": "Scan p.11"
      },
      {
        "flangeClass": "600",
        "size": "10",
        "displaySize": "10",
        "rfId": "10.75",
        "rfOd": "12.75",
        "area": "36.90",
        "bolts": "16",
        "boltSize": "1.25",
        "torque60": "1000",
        "compForce": "55740",
        "maxStressAvail": "24172",
        "internalPressure": "<1500",
        "minGasketStress": "9400",
        "minTorque": "389",
        "maxRecAvailStress": "15000",
        "preferredTorque": "621",
        "source": "Scan p.11"
      },
      {
        "flangeClass": "600",
        "size": "12",
        "displaySize": "12",
        "rfId": "12.75",
        "rfOd": "15.00",
        "area": "49.01",
        "bolts": "20",
        "boltSize": "1.25",
        "torque60": "1000",
        "compForce": "55740",
        "maxStressAvail": "22745",
        "internalPressure": "<1500",
        "minGasketStress": "9400",
        "minTorque": "413",
        "maxRecAvailStress": "15000",
        "preferredTorque": "659",
        "source": "Scan p.11"
      },
      {
        "flangeClass": "600",
        "size": "14",
        "displaySize": "14",
        "rfId": "14.00",
        "rfOd": "16.25",
        "area": "53.43",
        "bolts": "20",
        "boltSize": "1.38",
        "torque60": "1360",
        "compForce": "69300",
        "maxStressAvail": "25941",
        "internalPressure": "<1500",
        "minGasketStress": "9400",
        "minTorque": "493",
        "maxRecAvailStress": "15000",
        "preferredTorque": "786",
        "source": "Scan p.11"
      },
      {
        "flangeClass": "600",
        "size": "16",
        "displaySize": "16",
        "rfId": "16.00",
        "rfOd": "18.50",
        "area": "67.71",
        "bolts": "20",
        "boltSize": "1.50",
        "torque60": "1600",
        "compForce": "84300",
        "maxStressAvail": "24902",
        "internalPressure": "<1500",
        "minGasketStress": "9400",
        "minTorque": "604",
        "maxRecAvailStress": "15000",
        "preferredTorque": "964",
        "source": "Scan p.11"
      },
      {
        "flangeClass": "600",
        "size": "18",
        "displaySize": "18",
        "rfId": "18.00",
        "rfOd": "21.00",
        "area": "91.85",
        "bolts": "20",
        "boltSize": "1.63",
        "torque60": "2200",
        "compForce": "100800",
        "maxStressAvail": "21950",
        "internalPressure": "<1500",
        "minGasketStress": "9400",
        "minTorque": "942",
        "maxRecAvailStress": "15000",
        "preferredTorque": "1503",
        "source": "Scan p.11"
      },
      {
        "flangeClass": "600",
        "size": "20",
        "displaySize": "20",
        "rfId": "20.00",
        "rfOd": "23.00",
        "area": "101.27",
        "bolts": "24",
        "boltSize": "1.63",
        "torque60": "2200",
        "compForce": "100800",
        "maxStressAvail": "23890",
        "internalPressure": "<1500",
        "minGasketStress": "9400",
        "minTorque": "866",
        "maxRecAvailStress": "15000",
        "preferredTorque": "1381",
        "source": "Scan p.11"
      },
      {
        "flangeClass": "600",
        "size": "24",
        "displaySize": "24",
        "rfId": "24.00",
        "rfOd": "27.25",
        "area": "130.75",
        "bolts": "24",
        "boltSize": "1.88",
        "torque60": "4000",
        "compForce": "138240",
        "maxStressAvail": "25375",
        "internalPressure": "<1500",
        "minGasketStress": "9400",
        "minTorque": "1482",
        "maxRecAvailStress": "15000",
        "preferredTorque": "2365",
        "source": "Scan p.11"
      }
    ],
    "900": [
      {
        "flangeClass": "900",
        "size": "0.5",
        "displaySize": "1/2",
        "rfId": "0.84",
        "rfOd": "1.38",
        "area": "0.94",
        "bolts": "4",
        "boltSize": "0.75",
        "torque60": "200",
        "compForce": "18120",
        "maxStressAvail": "77020",
        "internalPressure": "<2250",
        "minGasketStress": "9200",
        "minTorque": "24",
        "maxRecAvailStress": "15000",
        "preferredTorque": "39",
        "source": "Scan p.10"
      },
      {
        "flangeClass": "900",
        "size": "0.75",
        "displaySize": "3/4",
        "rfId": "1.06",
        "rfOd": "1.69",
        "area": "1.36",
        "bolts": "4",
        "boltSize": "0.75",
        "torque60": "200",
        "compForce": "18120",
        "maxStressAvail": "53294",
        "internalPressure": "<2250",
        "minGasketStress": "9200",
        "minTorque": "35",
        "maxRecAvailStress": "15000",
        "preferredTorque": "56",
        "source": "Scan p.10"
      },
      {
        "flangeClass": "900",
        "size": "1",
        "displaySize": "1",
        "rfId": "1.31",
        "rfOd": "2.00",
        "area": "1.79",
        "bolts": "4",
        "boltSize": "0.88",
        "torque60": "320",
        "compForce": "25140",
        "maxStressAvail": "56089",
        "internalPressure": "<2250",
        "minGasketStress": "9400",
        "minTorque": "54",
        "maxRecAvailStress": "15000",
        "preferredTorque": "86",
        "source": "Scan p.10"
      },
      {
        "flangeClass": "900",
        "size": "1.25",
        "displaySize": "1-1/4",
        "rfId": "1.66",
        "rfOd": "2.50",
        "area": "2.74",
        "bolts": "4",
        "boltSize": "0.88",
        "torque60": "320",
        "compForce": "25140",
        "maxStressAvail": "36659",
        "internalPressure": "<2250",
        "minGasketStress": "9400",
        "minTorque": "82",
        "maxRecAvailStress": "15000",
        "preferredTorque": "131",
        "source": "Scan p.10"
      },
      {
        "flangeClass": "900",
        "size": "1.5",
        "displaySize": "1-1/2",
        "rfId": "1.91",
        "rfOd": "2.88",
        "area": "3.65",
        "bolts": "4",
        "boltSize": "1.00",
        "torque60": "490",
        "compForce": "33060",
        "maxStressAvail": "36257",
        "internalPressure": "<2250",
        "minGasketStress": "9400",
        "minTorque": "127",
        "maxRecAvailStress": "15000",
        "preferredTorque": "203",
        "source": "Scan p.10"
      },
      {
        "flangeClass": "900",
        "size": "2",
        "displaySize": "2",
        "rfId": "2.38",
        "rfOd": "3.62",
        "area": "5.84",
        "bolts": "8",
        "boltSize": "0.88",
        "torque60": "320",
        "compForce": "25140",
        "maxStressAvail": "34436",
        "internalPressure": "<2250",
        "minGasketStress": "9400",
        "minTorque": "87",
        "maxRecAvailStress": "15000",
        "preferredTorque": "139",
        "source": "Scan p.10"
      },
      {
        "flangeClass": "900",
        "size": "2.5",
        "displaySize": "2-1/2",
        "rfId": "2.88",
        "rfOd": "4.12",
        "area": "6.81",
        "bolts": "8",
        "boltSize": "1.00",
        "torque60": "490",
        "compForce": "33060",
        "maxStressAvail": "36815",
        "internalPressure": "<2250",
        "minGasketStress": "9400",
        "minTorque": "119",
        "maxRecAvailStress": "15000",
        "preferredTorque": "189",
        "source": "Scan p.10"
      },
      {
        "flangeClass": "900",
        "size": "3",
        "displaySize": "3",
        "rfId": "3.50",
        "rfOd": "5.00",
        "area": "10.01",
        "bolts": "8",
        "boltSize": "0.88",
        "torque60": "320",
        "compForce": "25140",
        "maxStressAvail": "20094",
        "internalPressure": "<2250",
        "minGasketStress": "9400",
        "minTorque": "150",
        "maxRecAvailStress": "15000",
        "preferredTorque": "239",
        "source": "Scan p.10"
      },
      {
        "flangeClass": "900",
        "size": "4",
        "displaySize": "4",
        "rfId": "4.50",
        "rfOd": "6.19",
        "area": "14.18",
        "bolts": "8",
        "boltSize": "1.13",
        "torque60": "710",
        "compForce": "43680",
        "maxStressAvail": "24640",
        "internalPressure": "<2250",
        "minGasketStress": "9400",
        "minTorque": "271",
        "maxRecAvailStress": "15000",
        "preferredTorque": "432",
        "source": "Scan p.10"
      },
      {
        "flangeClass": "900",
        "size": "5",
        "displaySize": "5",
        "rfId": "5.56",
        "rfOd": "7.31",
        "area": "17.68",
        "bolts": "8",
        "boltSize": "1.25",
        "torque60": "1000",
        "compForce": "55740",
        "maxStressAvail": "25221",
        "internalPressure": "<2250",
        "minGasketStress": "9400",
        "minTorque": "373",
        "maxRecAvailStress": "15000",
        "preferredTorque": "595",
        "source": "Scan p.10"
      },
      {
        "flangeClass": "900",
        "size": "6",
        "displaySize": "6",
        "rfId": "6.62",
        "rfOd": "8.50",
        "area": "22.31",
        "bolts": "12",
        "boltSize": "1.13",
        "torque60": "710",
        "compForce": "43680",
        "maxStressAvail": "23490",
        "internalPressure": "<2250",
        "minGasketStress": "9400",
        "minTorque": "284",
        "maxRecAvailStress": "15000",
        "preferredTorque": "453",
        "source": "Scan p.10"
      },
      {
        "flangeClass": "900",
        "size": "8",
        "displaySize": "8",
        "rfId": "8.62",
        "rfOd": "10.62",
        "area": "30.21",
        "bolts": "12",
        "boltSize": "1.38",
        "torque60": "1360",
        "compForce": "69300",
        "maxStressAvail": "27530",
        "internalPressure": "<2250",
        "minGasketStress": "9400",
        "minTorque": "464",
        "maxRecAvailStress": "15000",
        "preferredTorque": "741",
        "source": "Scan p.10"
      },
      {
        "flangeClass": "900",
        "size": "10",
        "displaySize": "10",
        "rfId": "10.75",
        "rfOd": "12.75",
        "area": "36.90",
        "bolts": "16",
        "boltSize": "1.38",
        "torque60": "1360",
        "compForce": "69300",
        "maxStressAvail": "30053",
        "internalPressure": "<2250",
        "minGasketStress": "9400",
        "minTorque": "425",
        "maxRecAvailStress": "15000",
        "preferredTorque": "679",
        "source": "Scan p.10"
      },
      {
        "flangeClass": "900",
        "size": "12",
        "displaySize": "12",
        "rfId": "12.75",
        "rfOd": "15.00",
        "area": "49.01",
        "bolts": "20",
        "boltSize": "1.38",
        "torque60": "1360",
        "compForce": "69300",
        "maxStressAvail": "28278",
        "internalPressure": "<2250",
        "minGasketStress": "9400",
        "minTorque": "452",
        "maxRecAvailStress": "15000",
        "preferredTorque": "721",
        "source": "Scan p.10"
      },
      {
        "flangeClass": "900",
        "size": "14",
        "displaySize": "14",
        "rfId": "14.00",
        "rfOd": "16.25",
        "area": "53.43",
        "bolts": "20",
        "boltSize": "1.50",
        "torque60": "1600",
        "compForce": "84300",
        "maxStressAvail": "31556",
        "internalPressure": "<2250",
        "minGasketStress": "9600",
        "minTorque": "487",
        "maxRecAvailStress": "15000",
        "preferredTorque": "761",
        "source": "Scan p.10"
      },
      {
        "flangeClass": "900",
        "size": "16",
        "displaySize": "16",
        "rfId": "16.00",
        "rfOd": "18.50",
        "area": "67.71",
        "bolts": "20",
        "boltSize": "1.63",
        "torque60": "2200",
        "compForce": "100800",
        "maxStressAvail": "29776",
        "internalPressure": "<2250",
        "minGasketStress": "9600",
        "minTorque": "709",
        "maxRecAvailStress": "15000",
        "preferredTorque": "1108",
        "source": "Scan p.10"
      },
      {
        "flangeClass": "900",
        "size": "18",
        "displaySize": "18",
        "rfId": "18.00",
        "rfOd": "21.00",
        "area": "91.85",
        "bolts": "20",
        "boltSize": "1.88",
        "torque60": "4000",
        "compForce": "138240",
        "maxStressAvail": "30103",
        "internalPressure": "<2250",
        "minGasketStress": "9400",
        "minTorque": "1249",
        "maxRecAvailStress": "15000",
        "preferredTorque": "1993",
        "source": "Scan p.10"
      },
      {
        "flangeClass": "900",
        "size": "20",
        "displaySize": "20",
        "rfId": "20.00",
        "rfOd": "23.00",
        "area": "101.27",
        "bolts": "20",
        "boltSize": "2.00",
        "torque60": "4400",
        "compForce": "159120",
        "maxStressAvail": "31426",
        "internalPressure": "<2250",
        "minGasketStress": "9400",
        "minTorque": "1316",
        "maxRecAvailStress": "15000",
        "preferredTorque": "2100",
        "source": "Scan p.10"
      },
      {
        "flangeClass": "900",
        "size": "24",
        "displaySize": "24",
        "rfId": "24.00",
        "rfOd": "27.25",
        "area": "130.75",
        "bolts": "20",
        "boltSize": "2.50",
        "torque60": "8800",
        "compForce": "257520",
        "maxStressAvail": "39391",
        "internalPressure": "<2250",
        "minGasketStress": "9400",
        "minTorque": "2100",
        "maxRecAvailStress": "15000",
        "preferredTorque": "3351",
        "source": "Scan p.10"
      }
    ]
  },
  "paperGasketNote": "Garlock .125\" compressed sheet and GYLON ring gasket torque tables recreated from Scan.pdf pages 10-14. Source: uploaded Scan.pdf pages 10-14. Values are based on raised-face metallic flanges. For lined and/or non-metallic raised-face flanges, consult the flange manufacturer to confirm suitability. Multi-Swell 3760 maximum recommended gasket stress is 10,000 psi. Torque values are ft-lbs per bolt; source pressure labels are retained as printed, not an independent assembly or job approval.",
  "fieldChecklists": [
    {
      "title": "Job Setup",
      "items": [
        "Customer, location, date, technician, and job number are filled in.",
        "Machine and job type match the operation being run.",
        "Notes capture anything the next person cannot see from the calculator numbers."
      ]
    },
    {
      "title": "BCO / Geometry",
      "items": [
        "Pipe material, nominal size, schedule, pipe ID, and cutter OD are verified.",
        "BCO warning is clear before using the number in ETA or workflow.",
        "Geometry lock is only used after the pipe and cutter values are confirmed."
      ]
    },
    {
      "title": "Hot Tap",
      "items": [
        "MD, LD sign, PTC, and machine travel are checked against the physical setup.",
        "ETA is using the current BCO and correct cutter size.",
        "Coupon/cutter notes are captured before saving the job."
      ]
    },
    {
      "title": "Line Stop",
      "items": [
        "Variant is correct: Standard, HTP, or Hi-Stop.",
        "Line Stop Travel is optional, but Machine Travel should be entered when you want the travel check.",
        "Warnings are reviewed before marking the stage ready."
      ]
    },
    {
      "title": "Completion Plug",
      "items": [
        "Start, JBF, and plug travel fields are entered from the correct side of the job.",
        "Completion plug stage is only needed when the loaded job has plug data or the operation requires it.",
        "Save after plug numbers are entered so the shared job keeps the final operation state."
      ]
    },
    {
      "title": "Before Save / Share",
      "items": [
        "Operation dropdown shows every hot tap, line stop, or completion plug in the job.",
        "Switch between operations once and confirm each card still shows its own values.",
        "Save local first, then sync shared when the current job looks right."
      ]
    }
  ],
  "fieldChecklistNote": "Source reminders from the existing TapCalc workflow. Some legacy controls, geometry lock, and shared-save steps are not implemented in this pre-alpha study. Reference viewing does not mark stages ready or authorize shared writes; pre-alpha edits remain local.",
  "stopMath": [
    {
      "title": "Standard Line Stop",
      "items": [
        "Set Point = MD +/- LD + POD - Wall",
        "Use for conventional line stop heads when you need lower-in from the training set-point method."
      ]
    },
    {
      "title": "HTP Stop",
      "items": [
        "TCO = MD +/- LD + PTC + BCO",
        "HTP BCO follows the pipe size chart. Plug Set uses PSD +/- LD."
      ]
    },
    {
      "title": "Hi-Stop Cutout",
      "items": [
        "TCO = (RL/2) + (POD/2) + CL + PTC",
        "Verify reamer length, cutter length, and pilot-to-cutter before trusting the cutout mark."
      ]
    },
    {
      "title": "Hi-Stop Plug Set",
      "items": [
        "Plug Set = PSD + MD +/- LD + 1/2 POD",
        "PSD = ((RCD - PB) / (2 x Plug Taper)) + 0.25."
      ]
    },
    {
      "title": "Hi-Stop Notes",
      "items": [
        "Minimum wall thickness is schedule 40",
        "Training notes also call out 12 o'clock as the preferred location and no PTC on 2\" and smaller Hi-Stops."
      ]
    },
    {
      "title": "Completion Plug",
      "items": [
        "Pipeline LI = JBF + LD",
        "Pipeline side-outlet completion plug training also uses LI = FTD - TMU +/- LD."
      ]
    }
  ],
  "stopMathNote": "Source training formulas and field notes are equipment-specific, not a substitute for the complete approved procedure. These formulas are not automatically applied to the job calculator. The pipeline/side-outlet completion-plug methods are distinct from the pre-alpha general completion-plug workflow.",
  "smartstop": {
    "torqueNote": "Only for the source assumptions: ASTM A574/F835 screw material, .14 K-factor / .10 friction factor, lubricated with nickel-based anti-seize. Not a general bolt-torque chart.",
    "sourceNotes": [
      "TEAM SmartStop Training packet, 2316_001.pdf. Suffix charts: PDF pages 96-101 / printed pages 29-34. Seal ring torque: PDF page 102 / printed page 35.",
      "Chart values and merged component cells are transcribed from the supplied scan. Range overlaps, shared endpoints, and source annotations are preserved. Multiple matches require review; this lookup never chooses a kit for you.",
      "The 6 inch and 12 inch charts include overlapping wall ranges. Use the applicable source and approved equipment requirements to resolve ambiguity. Do not round measurements into a matching range.",
      "Rows marked 1480 psi retain that source annotation; it is not approval of the complete assembly or job. Unmarked rows do not receive an inferred pressure rating.",
      "This read-only reference does not change job data or replace the approved setup, breakdown, field-execution procedures, or equipment drawings. Those procedures and dimensional stack-ups are not reproduced here."
    ]
  },
  "folding": {
    "sourceNote": "Level III / 1- Folding Head Line Stops.pdf. Capacity: source page 5. Set-point helper: source pages 13-14.",
    "maxTemperature": "180 deg F / 82.2 deg C",
    "capacityNote": "Pressure rating decreases when temperature is greater than 100 deg F / 37.8 deg C. Confirm job-specific rating before treating this as an approval.",
    "ds803Note": "DS-803 entries called out in the packet include pipe size, tap size, product, wall thickness, flange rating, pressure, temperature, and FHLS orientation/configuration.",
    "goodFit": [
      "No split tee fitting required.",
      "Smaller/lighter equipment than conventional line stop setups.",
      "Can incorporate bypass lines.",
      "Can be left in place for extended periods.",
      "Fittings can be rebuilt and re-entered."
    ],
    "watchOuts": [
      "Less effective with out-of-round pipe.",
      "Limited by flow.",
      "Build-up in the line can affect the stop.",
      "Typical applications listed are water/wastewater and flare lines."
    ],
    "headAssembly": [
      "Set the top wheel to 1/8 inch less than inside pipe radius.",
      "Set the bottom wheel equal to half of the pipe inside diameter.",
      "Square the arms and verify the head is fully extended.",
      "Adjust strut arms and foot pad to inside pipe radius as required.",
      "Verify the nose wheel does not interfere with the valve gate-to-flange clearance."
    ],
    "overviewNotes": [
      "Smaller hot tap than conventional stop",
      "Reduced pressure / temperature capability",
      "Standard seals: Buna, Viton, EPDM, Urethane"
    ]
  },
  "bearingLashNote": "If bearing lash exceeds .020\", adjust the feed screw bearing nut and get supervisor direction as required."
};
