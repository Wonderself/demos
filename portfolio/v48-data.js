/** V48: standalone verified content and trilingual editorial presentation. Screenshot records retain their original provenance. */
export const CONTACT=Object.freeze({
  "phone": "+972552418324",
  "phoneDisplay": "+972 55 241 8324",
  "phoneHref": "tel:+972552418324"
});
export const PROJECTS=Object.freeze([
  {
    "id": "aismad",
    "name": "AISmad",
    "access": "sign-in-required",
    "screenshots": [
      {
        "id": "aismad-document-context",
        "src": "assets/v41/screenshots/aismad-document-context-preview.webp",
        "width": 1440,
        "height": 800,
        "sha256": "2aa1dd3a10b61c215748c1d14273e33887535fbf784c55fec9544bfba1bb3084",
        "fullSrc": "assets/v41/screenshots/aismad-document-context.webp",
        "fullWidth": 1440,
        "fullHeight": 800,
        "fullSha256": "81762ed858c038f455a9329f0e9fa0a227762dba0f036e666c349f46244c01a6",
        "bytes": 60726,
        "fullBytes": 42404,
        "originalEvidencePath": "research/v41/captures/aismad-document-context.png",
        "originalSha256": "427227a68d00b066ba1e654ddda24cedfa9fb29a2f1e1035938ebc366bd7164b",
        "type": "actual-screenshot",
        "functionalRole": "conversation-with-document-sources",
        "captureLanguage": "fr-en-native-mixed",
        "caption": {
          "fr": "Conversation et sources · démo locale",
          "en": "Conversation and sources · local demo",
          "he": "שיחה ומקורות · הדגמה מקומית"
        },
        "alt": {
          "fr": "AISmad : une vraie réponse du modèle local sur le programme fictif de formation, avec les sources documentaires sélectionnées.",
          "en": "AISmad: a real local-model answer about a fictional training programme, with selected document sources.",
          "he": "AISmad: תשובה אמיתית של מודל מקומי על תוכנית הדרכה לדוגמה, עם מקורות המסמכים שנבחרו."
        },
        "source": {
          "kind": "native-application-browser-test",
          "repo": "Wonderself/AISmad",
          "repository": "Wonderself/AISmad",
          "commit": "781ea11c7debea526bfba0760ef09d130e00864d",
          "branch": "main",
          "date": "2026-11-29T15:28:28.974859+00:00",
          "url": "https://github.com/Wonderself/AISmad/tree/781ea11c7debea526bfba0760ef09d130e00864d",
          "sourceRoute": "/?lang=fr",
          "route": "/?lang=fr",
          "version": "781ea11c7debea526bfba0760ef09d130e00864d",
          "dateKind": "actual-capture",
          "status": "local-demonstration",
          "language": "fr-en-native-mixed",
          "evidence": "assets/v41/screenshots/AISMAD-PROVENANCE.json#aismad-document-context",
          "pageErrors": [],
          "originalPath": "research/v41/captures/aismad-document-context.png",
          "originalSha256": "427227a68d00b066ba1e654ddda24cedfa9fb29a2f1e1035938ebc366bd7164b",
          "originalBytes": 99222,
          "runtimeOrigin": "http://127.0.0.1:8765",
          "sourceIsFullPageScreenshot": false,
          "originalDimensions": {
            "width": 1440,
            "height": 800
          },
          "crop": null,
          "captureTool": "Native pytest/Playwright browser fixture; existing system Chromium 156.0.8078.79",
          "captureOrigin": "Native application browser test extended from AISmad tests/conftest.py and tests/test_cycle42_launch_acceptance_ui.py; real FastAPI, SQLite, documents and local Ollama with no UI/API/model doubles. No portfolio QA.",
          "captureScript": "research/v41/captures/aismad-native-capture-test.py",
          "captureScriptSha256": "bda3c9426b44e91fe86ec57bc4d83df9a878ea807238a37dcb18587f63c05de6",
          "parentScripts": [
            "tests/conftest.py::browser",
            "tests/conftest.py::fill_exact",
            "tests/test_cycle42_launch_acceptance_ui.py::_login_ui",
            "tests/test_cycle42_launch_acceptance_ui.py::_open_projects",
            "tests/test_cycle42_launch_acceptance_ui.py::_ask_project_question"
          ],
          "access": "isolated-demo-account",
          "stage": "Local real FastAPI backend and unmodified frontend with synthetic documents; no production availability claim. Native product displays Atelier.",
          "sourceModified": false,
          "uiOrApiMocks": false,
          "AIResponseFabricated": false,
          "verifiedAt": "2026-11-29"
        },
        "derivatives": {
          "full": "WebP lossless, RGB pixels checked equal to original PNG",
          "preview": "WebP quality 92, same intrinsic dimensions",
          "crop": null
        }
      },
      {
        "id": "aismad-document-library",
        "src": "assets/v41/screenshots/aismad-document-library-preview.webp",
        "width": 760,
        "height": 1080,
        "sha256": "6917f18b3ceb35328d3f2e6d224f4d8a9e6bf90dabe1799c72d53bb88c7b0971",
        "fullSrc": "assets/v41/screenshots/aismad-document-library.webp",
        "fullWidth": 760,
        "fullHeight": 1080,
        "fullSha256": "0c7175a5cca5da239ce9928dfd02cb156a8609dd86655b9af799818699033241",
        "bytes": 30612,
        "fullBytes": 20022,
        "originalEvidencePath": "research/v41/captures/aismad-document-library.png",
        "originalSha256": "2c2ece1781aee7b3e36d171ba951b24bba854b9d0e399eff30596f0653affcdf",
        "type": "actual-screenshot",
        "functionalRole": "project-document-library",
        "captureLanguage": "fr-en-native-mixed",
        "caption": {
          "fr": "Documents du projet · démo locale",
          "en": "Project documents · local demo",
          "he": "מסמכי הפרויקט · הדגמה מקומית"
        },
        "alt": {
          "fr": "AISmad : bibliothèque du projet de démonstration avec trois documents fictifs importés et leurs commandes de téléchargement et de remplacement.",
          "en": "AISmad: the demo project library with three imported fictional documents and download and replace controls.",
          "he": "AISmad: ספריית פרויקט ההדגמה עם שלושה מסמכים לדוגמה ופעולות הורדה והחלפה."
        },
        "source": {
          "kind": "native-application-browser-test",
          "repo": "Wonderself/AISmad",
          "repository": "Wonderself/AISmad",
          "commit": "781ea11c7debea526bfba0760ef09d130e00864d",
          "branch": "main",
          "date": "2026-11-29T15:22:21.462702+00:00",
          "url": "https://github.com/Wonderself/AISmad/tree/781ea11c7debea526bfba0760ef09d130e00864d",
          "sourceRoute": "/?lang=fr",
          "route": "/?lang=fr",
          "version": "781ea11c7debea526bfba0760ef09d130e00864d",
          "dateKind": "actual-capture",
          "status": "local-demonstration",
          "language": "fr-en-native-mixed",
          "evidence": "assets/v41/screenshots/AISMAD-PROVENANCE.json#aismad-document-library",
          "pageErrors": [],
          "originalPath": "research/v41/captures/aismad-document-library.png",
          "originalSha256": "2c2ece1781aee7b3e36d171ba951b24bba854b9d0e399eff30596f0653affcdf",
          "originalBytes": 57642,
          "runtimeOrigin": "http://127.0.0.1:8765",
          "sourceIsFullPageScreenshot": false,
          "originalDimensions": {
            "width": 760,
            "height": 1080
          },
          "crop": null,
          "captureTool": "Native pytest/Playwright browser fixture; existing system Chromium 156.0.8078.79",
          "captureOrigin": "Native application browser test extended from AISmad tests/conftest.py and tests/test_cycle42_launch_acceptance_ui.py; real FastAPI, SQLite, documents and local Ollama with no UI/API/model doubles. No portfolio QA.",
          "captureScript": "research/v41/captures/aismad-native-capture-test.py",
          "captureScriptSha256": "bda3c9426b44e91fe86ec57bc4d83df9a878ea807238a37dcb18587f63c05de6",
          "parentScripts": [
            "tests/conftest.py::browser",
            "tests/conftest.py::fill_exact",
            "tests/test_cycle42_launch_acceptance_ui.py::_login_ui",
            "tests/test_cycle42_launch_acceptance_ui.py::_open_projects",
            "tests/test_cycle42_launch_acceptance_ui.py::_ask_project_question"
          ],
          "access": "isolated-demo-account",
          "stage": "Local real FastAPI backend and unmodified frontend with synthetic documents; no production availability claim. Native product displays Atelier.",
          "sourceModified": false,
          "uiOrApiMocks": false,
          "AIResponseFabricated": false,
          "verifiedAt": "2026-11-29"
        },
        "derivatives": {
          "full": "WebP lossless, RGB pixels checked equal to original PNG",
          "preview": "WebP quality 92, same intrinsic dimensions",
          "crop": null
        }
      }
    ],
    "href": "https://cg0k44wckw8gokwos4c0s4ko.188.245.182.200.sslip.io/",
    "hrefByLanguage": {
      "en": "https://cg0k44wckw8gokwos4c0s4ko.188.245.182.200.sslip.io/?lang=en",
      "fr": "https://cg0k44wckw8gokwos4c0s4ko.188.245.182.200.sslip.io/?lang=fr",
      "he": "https://cg0k44wckw8gokwos4c0s4ko.188.245.182.200.sslip.io/?lang=en"
    },
    "destinationNote": {
      "en": "",
      "fr": "",
      "he": "ממשק באנגלית"
    }
  },
  {
    "id": "regis",
    "name": "DIGITUP",
    "access": "public-website",
    "screenshots": [
      {
        "id": "digitup-us-20261130",
        "type": "actual-screenshot",
        "functionalRole": "funding-search-us",
        "src": "assets/v49-19/screenshots/digitup-us-20261130.png",
        "width": 1440,
        "height": 2638,
        "bytes": 431095,
        "sha256": "964f2d90e084d6728dff7d2a74bb477b7d49ff06e944f168a3e4831bdce9fbeb",
        "fullSrc": "assets/v49-19/screenshots/digitup-us-20261130.png",
        "fullWidth": 1440,
        "fullHeight": 2638,
        "fullBytes": 431095,
        "fullSha256": "964f2d90e084d6728dff7d2a74bb477b7d49ff06e944f168a3e4831bdce9fbeb",
        "caption": {
          "en": "United States · funding search (29 Nov 2026)",
          "fr": "États-Unis · recherche de financements (29/11/2026)",
          "he": "ארצות הברית · חיפוש מימון (29.11.2026)"
        },
        "alt": {
          "en": "DIGITUP interface in English: country selector, funding search, category filters and US opportunity cards linked to their original sources.",
          "fr": "Interface DIGITUP en anglais : choix du pays, recherche de financements, filtres par catégorie et opportunités américaines avec liens vers les sources originales.",
          "he": "ממשק DIGITUP באנגלית: בחירת מדינה, חיפוש מימון, סינון לפי סוג וכרטיסי הזדמנויות בארצות הברית עם קישורים למקורות המקוריים."
        },
        "source": {
          "kind": "existing-github-actions-qa-browser-capture",
          "repo": "Wonderself/Regis",
          "repositoryCommit": "9f68ae8d8b9908eda5e9da2d1647b91746389994",
          "commit": "9f68ae8d8b9908eda5e9da2d1647b91746389994",
          "commitMeaning": "Exact source commit of the retained CI capture; anonymous /api/release independently confirms the same commit is currently online on 2 Dec 2026. Not a new live browser capture.",
          "date": "2026-11-29",
          "retrievedDateUTC": "2026-11-30",
          "capturedDuringUTC": {
            "startedAt": "2026-11-29T22:15:59.837Z",
            "completedAt": "2026-11-29T22:16:55.195Z"
          },
          "language": "en-US",
          "status": "ci-capture-of-current-online-source",
          "captureOrigin": "Existing upstream GitHub Actions QA capture, retrieved through the connected GitHub artifact API. No browser or screenshot creation in this task.",
          "sourcePath": "visual-audit/funding-us-1440.png",
          "gitBlob": null,
          "gitBlobMeaning": "PNG is stored in a GitHub Actions artifact, not a committed repository blob.",
          "url": "https://regis.flash-ai.pro/funding/us",
          "route": "/funding/us",
          "captureBaseURL": "http://localhost:3500",
          "viewport": {
            "width": 1440,
            "height": 1000
          },
          "fullPage": true,
          "runtimeVersion": "9f68ae8d8b9908eda5e9da2d1647b91746389994",
          "version": "9f68ae8d8b9908eda5e9da2d1647b91746389994",
          "browser": "Chromium through Playwright; exact browser version not recorded in the retained report.",
          "workflowRunId": 46316005430,
          "workflowRunURL": "https://github.com/Wonderself/Regis/actions/runs/46316005430",
          "workflowConclusion": "success",
          "artifactId": 15332445833,
          "artifactArchivePath": "visual-audit/funding-us-1440.png",
          "artifactArchiveSHA256": "42deaf2d8600c9fa0fcd35695a7685768723ab51eb3bbd3312568b4cbf65b959",
          "captureScriptPath": "scripts/visual-audit.mjs",
          "captureScriptGitBlob": "f3d77b52a76cc339a53b759c0f918cf724c62b02",
          "captureScriptURL": "https://github.com/Wonderself/Regis/blob/9f68ae8d8b9908eda5e9da2d1647b91746389994/scripts/visual-audit.mjs",
          "evidence": "visual-audit/report.json inside the same artifact",
          "evidenceSHA256": "97802818398ca2fa75dc0305b6c4e7126e3982f3ba7cb5c668005b256a8e815d",
          "reportedChecks": {
            "status": 200,
            "overflow": 0,
            "heading": "Find financial support.",
            "mainCount": 1,
            "h1Count": 1,
            "url": "/funding/us",
            "language": "en-US",
            "missingStylesheets": [],
            "brokenImages": [],
            "privateWorkspaceCount": 0,
            "operatorKeyCount": 0,
            "errors": []
          },
          "transport": "Isolated local production build; anonymous discovery; no sign-in, private workspace or real credentials; external integrations disabled.",
          "limitations": "Retained unchanged native CI screenshot of the exact source currently online. Capture was made 29 Nov 2026, release identity rechecked 2 Dec. Environment and catalog data at capture time can differ; no new browser screenshot was possible.",
          "currentOnlineReleaseCheck": {
            "url": "https://regis.flash-ai.pro/api/release",
            "checkedAtUTC": "2026-12-02T18:56:05.533548+00:00",
            "release": {
              "schemaVersion": 1,
              "commit": "9f68ae8d8b9908eda5e9da2d1647b91746389994",
              "builtAt": "2026-11-29T22:21:15.022Z"
            },
            "exactCommitMatchesCapture": true
          }
        },
        "processing": {
          "transform": "None — exact original PNG bytes",
          "crop": false,
          "resized": false,
          "contentEdited": false,
          "generatedUI": false
        },
        "selectionReason": "Full-width coherent native funding interface, no synthetic profile or mock provider response. Source identity matches the current online release exactly."
      },
      {
        "id": "digitup-fr-20261130",
        "type": "actual-screenshot",
        "functionalRole": "funding-search-fr",
        "src": "assets/v49-19/screenshots/digitup-fr-20261130.png",
        "width": 1440,
        "height": 2526,
        "bytes": 380372,
        "sha256": "07adaca30533933804b435e9f26f802383723b75bf4a94e9b781ca9516124b2b",
        "fullSrc": "assets/v49-19/screenshots/digitup-fr-20261130.png",
        "fullWidth": 1440,
        "fullHeight": 2526,
        "fullBytes": 380372,
        "fullSha256": "07adaca30533933804b435e9f26f802383723b75bf4a94e9b781ca9516124b2b",
        "caption": {
          "en": "France · funding search in French (29 Nov 2026)",
          "fr": "France · recherche de financements en français (29/11/2026)",
          "he": "צרפת · חיפוש מימון בצרפתית (29.11.2026)"
        },
        "alt": {
          "en": "DIGITUP interface in French: France selected, funding search, six funding categories and cards showing providers, eligibility disclosures and original-source links.",
          "fr": "Interface DIGITUP en français : pays France sélectionné, recherche, six catégories de financements et fiches avec organismes, critères repliables et liens vers les sources.",
          "he": "ממשק DIGITUP בצרפתית: צרפת נבחרת, חיפוש, שש קטגוריות מימון וכרטיסים עם הגופים המציעים, תנאי זכאות נפתחים וקישורים למקורות."
        },
        "source": {
          "kind": "existing-github-actions-qa-browser-capture",
          "repo": "Wonderself/Regis",
          "repositoryCommit": "9f68ae8d8b9908eda5e9da2d1647b91746389994",
          "commit": "9f68ae8d8b9908eda5e9da2d1647b91746389994",
          "commitMeaning": "Exact source commit of the retained CI capture; anonymous /api/release independently confirms the same commit is currently online on 2 Dec 2026. Not a new live browser capture.",
          "date": "2026-11-29",
          "retrievedDateUTC": "2026-11-30",
          "capturedDuringUTC": {
            "startedAt": "2026-11-29T22:15:59.837Z",
            "completedAt": "2026-11-29T22:16:55.195Z"
          },
          "language": "fr-FR",
          "status": "ci-capture-of-current-online-source",
          "captureOrigin": "Existing upstream GitHub Actions QA capture, retrieved through the connected GitHub artifact API. No browser or screenshot creation in this task.",
          "sourcePath": "visual-audit/catalogue-fr-1440.png",
          "gitBlob": null,
          "gitBlobMeaning": "PNG is stored in a GitHub Actions artifact, not a committed repository blob.",
          "url": "https://regis.flash-ai.pro/fr/aides",
          "route": "/fr/aides",
          "captureBaseURL": "http://localhost:3500",
          "viewport": {
            "width": 1440,
            "height": 1000
          },
          "fullPage": true,
          "runtimeVersion": "9f68ae8d8b9908eda5e9da2d1647b91746389994",
          "version": "9f68ae8d8b9908eda5e9da2d1647b91746389994",
          "browser": "Chromium through Playwright; exact browser version not recorded in the retained report.",
          "workflowRunId": 46316005430,
          "workflowRunURL": "https://github.com/Wonderself/Regis/actions/runs/46316005430",
          "workflowConclusion": "success",
          "artifactId": 15332445833,
          "artifactArchivePath": "visual-audit/catalogue-fr-1440.png",
          "artifactArchiveSHA256": "42deaf2d8600c9fa0fcd35695a7685768723ab51eb3bbd3312568b4cbf65b959",
          "captureScriptPath": "scripts/visual-audit.mjs",
          "captureScriptGitBlob": "f3d77b52a76cc339a53b759c0f918cf724c62b02",
          "captureScriptURL": "https://github.com/Wonderself/Regis/blob/9f68ae8d8b9908eda5e9da2d1647b91746389994/scripts/visual-audit.mjs",
          "evidence": "visual-audit/report.json inside the same artifact",
          "evidenceSHA256": "97802818398ca2fa75dc0305b6c4e7126e3982f3ba7cb5c668005b256a8e815d",
          "reportedChecks": {
            "status": 200,
            "overflow": 0,
            "heading": "Trouvez un financement.",
            "mainCount": 1,
            "h1Count": 1,
            "url": "/fr/aides",
            "language": "fr-FR",
            "missingStylesheets": [],
            "brokenImages": [],
            "privateWorkspaceCount": 0,
            "operatorKeyCount": 0,
            "errors": []
          },
          "transport": "Isolated local production build; anonymous discovery; no sign-in, private workspace or real credentials; external integrations disabled.",
          "limitations": "Retained unchanged native CI screenshot of the exact source currently online. Capture was made 29 Nov 2026, release identity rechecked 2 Dec. Environment and catalog data at capture time can differ; no new browser screenshot was possible.",
          "currentOnlineReleaseCheck": {
            "url": "https://regis.flash-ai.pro/api/release",
            "checkedAtUTC": "2026-12-02T18:56:05.533548+00:00",
            "release": {
              "schemaVersion": 1,
              "commit": "9f68ae8d8b9908eda5e9da2d1647b91746389994",
              "builtAt": "2026-11-29T22:21:15.022Z"
            },
            "exactCommitMatchesCapture": true
          }
        },
        "processing": {
          "transform": "None — exact original PNG bytes",
          "crop": false,
          "resized": false,
          "contentEdited": false,
          "generatedUI": false
        },
        "selectionReason": "Full-width coherent native funding interface, no synthetic profile or mock provider response. Source identity matches the current online release exactly."
      }
    ],
    "href": "https://regis.flash-ai.pro/",
    "hrefByLanguage": {
      "en": "https://regis.flash-ai.pro/",
      "fr": "https://regis.flash-ai.pro/fr",
      "he": "https://regis.flash-ai.pro/"
    },
    "destinationNote": {
      "en": "",
      "fr": "",
      "he": "ממשק באנגלית"
    }
  },
  {
    "id": "cinegeny",
    "name": "CineGeny",
    "href": "https://cinegeny.com",
    "access": "public-website",
    "screenshots": [
      {
        "id": "cinegeny-catalogue",
        "src": "assets/v41/screenshots/cinegeny-catalogue-20261129-preview.webp",
        "width": 1280,
        "height": 889,
        "fullSrc": "assets/v41/screenshots/cinegeny-catalogue-20261129.webp",
        "fullWidth": 1440,
        "fullHeight": 1000,
        "type": "actual-screenshot",
        "functionalRole": "trailer-catalogue",
        "caption": {
          "fr": "Bandes-annonces · catalogue (29/11/2026)",
          "en": "Trailers · catalogue (29 Nov 2026)",
          "he": "קדימונים · קטלוג (29.11.2026)"
        },
        "alt": {
          "fr": "CineGeny : catalogue des six bandes-annonces, noms des créateurs et commandes de découverte ; les votes sont verrouillés dans cette vue en anglais.",
          "en": "CineGeny: six-trailer catalogue with creator names and discovery controls; voting is locked in this English-language view.",
          "he": "CineGeny: קטלוג של שישה קדימונים עם שמות היוצרים ואפשרויות גילוי; ההצבעה נעולה בתצוגה זו באנגלית."
        },
        "source": {
          "kind": "live-production-browser-capture",
          "url": "https://cinegeny.com/bandes-annonces",
          "route": "/bandes-annonces",
          "status": "production",
          "date": "2026-11-29T15:22:26.177Z",
          "language": "en",
          "browser": "System Chromium 156.0.8078.79 via existing Playwright",
          "viewport": {
            "width": 1440,
            "height": 1000,
            "deviceScaleFactor": 1
          },
          "version": "Live deployment observed on 2026-11-29; repository commit not inferred. Public webpack fingerprint: webpack-2639e365e6b79da6.js.",
          "captureOrigin": "Native product QA screenshot loop adapted from Wonderself/cinegeny-site/scripts/qa.mjs, source blob d03b1d5d0e8202e909db5783608df3e3e3a42533. No portfolio browser QA.",
          "session": "Anonymous; essential cookies selected using the real consent button. No credentials, account, personal data or fixture injection.",
          "httpStatus": 200,
          "pageTitle": "Festival trailers — CINEGENY",
          "pageErrors": [],
          "evidence": "assets/v41/screenshots/CINEGENY-PROVENANCE.json#cinegeny-catalogue",
          "originalPath": "research/v41/cinegeny/raw/cinegeny-catalogue-20261129.png",
          "originalDimensions": [
            1440,
            1000
          ],
          "originalSHA256": "185a8b4dce98b667278a7cc545f27e19c5850f316b8b331ed71d2219e89c0f65",
          "crop": null,
          "transform": "Full WebP lossless, RGB pixel-identical to native PNG. Preview reduced to width1280 using Lanczos and WebP quality90; no crop, overlay, reconstruction or color filter."
        },
        "sha256": "d3f0e1adaebfd0da768de0cb6b7edbe23508f5e9241ecd8e0ccc7e62b74ade79",
        "fullSha256": "93bcf3e89fbe5b22b29ad62e33da4aeda8ffe9357029aa53a63549b246f4a62d",
        "bytes": 126272,
        "fullBytes": 501150
      },
      {
        "id": "cinegeny-create",
        "src": "assets/v41/screenshots/cinegeny-create-20261129-preview.webp",
        "width": 1280,
        "height": 978,
        "fullSrc": "assets/v41/screenshots/cinegeny-create-20261129.webp",
        "fullWidth": 1440,
        "fullHeight": 1100,
        "type": "actual-screenshot",
        "functionalRole": "studio-entry-and-path-selection",
        "caption": {
          "fr": "Studio · choisir son parcours (29/11/2026)",
          "en": "Studio · choose a starting point (29 Nov 2026)",
          "he": "סטודיו · בחירת מסלול (29.11.2026)"
        },
        "alt": {
          "fr": "CineGeny : entrée du studio avec les choix commencer une bande-annonce, utiliser une bande-annonce existante ou consulter l’option film complet à venir ; vue en anglais.",
          "en": "CineGeny: Studio entry with choices to start a trailer, use an existing trailer, or review the forthcoming full-film option; English-language view.",
          "he": "CineGeny: הכניסה לסטודיו מציגה התחלת קדימון, שימוש בקדימון קיים ואפשרות עתידית לסרט מלא; התצוגה באנגלית."
        },
        "source": {
          "kind": "live-production-browser-capture",
          "url": "https://cinegeny.com/create",
          "route": "/create",
          "status": "production",
          "date": "2026-11-29T15:23:09.289Z",
          "language": "en",
          "browser": "System Chromium 156.0.8078.79 via existing Playwright",
          "viewport": {
            "width": 1440,
            "height": 1100,
            "deviceScaleFactor": 1
          },
          "version": "Live deployment observed on 2026-11-29; repository commit not inferred. Public webpack fingerprint: webpack-2639e365e6b79da6.js.",
          "captureOrigin": "Native product QA screenshot loop adapted from Wonderself/cinegeny-site/scripts/qa.mjs, source blob d03b1d5d0e8202e909db5783608df3e3e3a42533. No portfolio browser QA.",
          "session": "Anonymous; essential cookies selected using the real consent button. No credentials, account, personal data or fixture injection.",
          "httpStatus": 200,
          "pageTitle": "Creative studio — CineGeny — CINEGENY",
          "pageErrors": [],
          "evidence": "assets/v41/screenshots/CINEGENY-PROVENANCE.json#cinegeny-create",
          "originalPath": "research/v41/cinegeny/raw/cinegeny-create-20261129.png",
          "originalDimensions": [
            1440,
            1100
          ],
          "originalSHA256": "e93b7de1a99f43d52370a1c99edd6b5fc85512bdebb5ba94744f8201ae7d5982",
          "crop": null,
          "transform": "Full WebP lossless, RGB pixel-identical to native PNG. Preview reduced to width1280 using Lanczos and WebP quality90; no crop, overlay, reconstruction or color filter."
        },
        "sha256": "92b6a1e5abf01e2ce5ba0d57f1eb7d5e8a7148e0d4e8c042b7e767b8e9ce3f95",
        "fullSha256": "791232be152763306ad52d501f59be66d8f86add223c9000bf95e21fd96f8c59",
        "bytes": 72902,
        "fullBytes": 176410
      }
    ],
    "hrefByLanguage": {
      "en": "https://cinegeny.com",
      "fr": "https://cinegeny.com",
      "he": "https://cinegeny.com"
    },
    "destinationNote": {
      "en": "Language selected on the CineGeny site",
      "fr": "Langue à choisir sur le site CineGeny",
      "he": "בחירת השפה באתר CineGeny"
    }
  },
  {
    "id": "apptiv",
    "name": "APPTIV",
    "access": "private-application",
    "screenshots": [
      {
        "id": "apptiv-search-preferences-20261201",
        "width": 390,
        "height": 844,
        "fullWidth": 390,
        "fullHeight": 844,
        "bytes": 68454,
        "fullBytes": 68454,
        "sha256": "15e525c79f8c7328cb6ce8024d1734cbc587d946eaffa43c3839ab29538c9220",
        "fullSha256": "15e525c79f8c7328cb6ce8024d1734cbc587d946eaffa43c3839ab29538c9220",
        "type": "actual-screenshot",
        "functionalRole": "search-preference-review",
        "caption": {
          "fr": "Préparer sa recherche · démonstration mobile (01/12/2026)",
          "en": "Prepare a search · mobile demonstration (1 Dec 2026)",
          "he": "הכנת חיפוש · הדגמה בנייד (1.12.2026)"
        },
        "alt": {
          "fr": "APPTIV : récapitulatif mobile des préférences de recherche, langues, lieu, métier et date de publication, avec critères à confirmer.",
          "en": "APPTIV: mobile search-preference summary with languages, location, role and publication window, before confirming the search.",
          "he": "APPTIV: סיכום העדפות חיפוש בנייד עם שפות, מיקום, תפקיד וטווח פרסום, לפני אישור החיפוש."
        },
        "source": {
          "kind": "existing-github-actions-isolated-browser-fixture",
          "repository": "Wonderself/Apptiv",
          "repo": "Wonderself/Apptiv",
          "commit": "12f42300952ed4337c788932320352ff5c97a8bb",
          "branch": "main",
          "version": "12f42300952ed4337c788932320352ff5c97a8bb",
          "date": "2026-12-01",
          "dateMeaning": "Workflow artifact created at 18:46:58Z; report observes screenshot scenario execution during 18:46:23–18:46:54Z. Individual screenshot timestamp not recorded.",
          "language": "en",
          "status": "latest-source-isolated-browser-demonstration",
          "url": "https://apptiv.flash-ai.pro/workspace?lang=en&view=discover",
          "route": "/tests/harness-local/search.html?journey=onboarding&lang=en",
          "captureBaseURL": "http://127.0.0.1:33405",
          "captureOrigin": "Existing native upstream Chromium QA screenshot retrieved through the connected GitHub artifact API; no new browser capture or workflow run.",
          "workflowRunId": 46717382125,
          "workflowRunURL": "https://github.com/Wonderself/Apptiv/actions/runs/46717382125",
          "workflowConclusion": "success",
          "artifactId": 15526621668,
          "artifactArchiveSHA256": "8def8830adfb1b73feae9a12809ad6242831e925106a4c6c303b4d399a819d3a",
          "artifactArchivePath": "search-setup-mobile.png",
          "captureScriptPath": "scripts/smoke-search-browser.mjs",
          "captureScriptGitBlob": "e3de425e2b0f7450c5f4f068a840ee7d9e4b11a2",
          "captureScriptURL": "https://github.com/Wonderself/Apptiv/blob/12f42300952ed4337c788932320352ff5c97a8bb/scripts/smoke-search-browser.mjs",
          "reportPath": "artifact/report.json",
          "reportSHA256": "3d5dd54ed72ae6d523b295fabffc1215de1061721b351f134f57a0569cc089d7",
          "limitations": "Real latest-source Chromium/React UI retained from CI, not captured from the online app. Isolated APIs/local profile. No synthetic employer or AI response is visible in this selected pair. First image shows explicitly prepared demo preferences. Second replays unchanged real public Wolt source rows captured 1 Dec13:42:49Z; missing work arrangement remains unknown. No live listing availability promise.",
          "processing": "None — original upstream PNG bytes unchanged.",
          "review": "Inspected original full image with view_image. Clean product UI, no SMOKE employer/test tokens, no private contacts, no fake AI answer; mobile viewport screenshot remains naturally scrolled.",
          "liveOriginCheckedAtUTC": "2026-12-02T18:56:05.533548+00:00",
          "liveOriginHTTPStatus": 200,
          "onlineRuntimeIdentity": "Unverified; /api/release is not available. Public origin frontend responds, but no signed-in browser capture or source-to-live hash binding was obtained.",
          "data": "Explicit local demonstration search profile with no private account data.",
          "deployedSourceEvidence": {
            "checkedAtUTC": "2026-12-02T19:05:04.597130+00:00",
            "latestObservedProductionWorkflow": {
              "url": "https://github.com/Wonderself/Apptiv/actions/runs/46718903606",
              "id": 46718903606,
              "sourceSha": "12f42300952ed4337c788932320352ff5c97a8bb",
              "conclusion": "success",
              "createdAt": "2026-12-01T18:47:50Z"
            },
            "artifact": {
              "id": 15525852703,
              "name": "apptiv-release-proofs-20261201-cv-search-12f4230",
              "sha256": "4c341497cbc64504333b7b0fab8f93ce865db895dc80c93216c3ba99951fb4e6",
              "member": "release-proof.json"
            },
            "verifiedRelease": {
              "kind": "APPTIV_VERIFIED_RELEASE",
              "sourceSha": "12f42300952ed4337c788932320352ff5c97a8bb",
              "verified": true,
              "verifiedAt": "2026-12-01T18:51:53.893Z",
              "imageId": "sha256:524288905534ac0d595899036c88afe5e2072c21a01c22e5b97bd5f0b97107c9",
              "deploymentUuid": "ei3mbps40bqeq5nmmd9gzbmk",
              "autoRollbackPerformed": false
            },
            "postReleaseQA": {
              "kind": "APPTIV_POST_RELEASE_QA",
              "ok": true,
              "sourceSha": "12f42300952ed4337c788932320352ff5c97a8bb",
              "verifiedAt": "2026-12-01T18:52:00.729Z"
            },
            "currentPublicHTTP": {
              "url": "https://apptiv.flash-ai.pro/",
              "status": 200,
              "scripts": [
                "/_next/static/chunks/rolldown-runtime-XKyaHtl9.js",
                "/_next/static/chunks/framework-CZYbymlE.js",
                "/_next/static/chunks/vinext-BOUSJgJR.js",
                "/_next/static/chunks/index-rHOOxWYk.js"
              ],
              "readinessURL": "https://apptiv.flash-ai.pro/api/health/ready",
              "readinessStatus": 200,
              "readinessBody": {
                "status": "ready"
              }
            },
            "scope": "A successful retained controlled-release receipt verifies that exact source12f4230 was deployed Dec1, with post-release checks. No later controlled-production workflow was observed in the recent100runs checked Dec2. Public site and readiness still HTTP200. Public readiness exposes no current commit stamp, so this is a deployment-receipt binding plus current reachability, not a newly authenticated live runtime probe. Screenshots remain original isolated local QA of that deployed source with API fixtures; they are not live-origin screenshots."
          }
        },
        "selectionReason": "Cleanest available latest-source UI views: illustrates explicit search preferences and honest missing-data review without cluttered SMOKE fixture strings or fabricated provider output. Both are narrow mobile views; a new authorized live workspace capture would be better.",
        "src": "assets/v49-19/screenshots/apptiv-search-preferences-20261201.png",
        "fullSrc": "assets/v49-19/screenshots/apptiv-search-preferences-20261201.png",
        "processing": {
          "transform": "None — exact original PNG bytes",
          "crop": false,
          "resized": false,
          "contentEdited": false,
          "generatedUI": false
        }
      },
      {
        "id": "apptiv-real-listing-replay-20261201",
        "width": 390,
        "height": 844,
        "fullWidth": 390,
        "fullHeight": 844,
        "bytes": 61016,
        "fullBytes": 61016,
        "sha256": "079444decd8737a78a5bdae42947d62e3c7eca3deccb6c0becfa8799b643b86c",
        "fullSha256": "079444decd8737a78a5bdae42947d62e3c7eca3deccb6c0becfa8799b643b86c",
        "type": "actual-screenshot",
        "functionalRole": "real-public-listing-replay",
        "caption": {
          "fr": "Examiner une offre · démonstration (01/12/2026)",
          "en": "Review a listing · demonstration (1 Dec 2026)",
          "he": "בדיקת משרה · הדגמה (1.12.2026)"
        },
        "alt": {
          "fr": "APPTIV : annonce publique Wolt Supply Chain Planner, informations manquantes signalées et actions pour ouvrir la source ou préparer son ajout ; rejeu local de l’annonce originale.",
          "en": "APPTIV: public Wolt Supply Chain Planner listing, missing information and actions to view the source or prepare import; local replay of the original listing.",
          "he": "APPTIV: משרת Supply Chain Planner ציבורית של Wolt, מידע חסר ואפשרויות לפתיחת המקור או הכנה להוספה; שחזור מקומי של המודעה המקורית."
        },
        "source": {
          "kind": "existing-github-actions-isolated-browser-fixture",
          "repository": "Wonderself/Apptiv",
          "repo": "Wonderself/Apptiv",
          "commit": "12f42300952ed4337c788932320352ff5c97a8bb",
          "branch": "main",
          "version": "12f42300952ed4337c788932320352ff5c97a8bb",
          "date": "2026-12-01",
          "dateMeaning": "Workflow artifact created at 18:46:58Z; report observes screenshot scenario execution during 18:46:23–18:46:54Z. Individual screenshot timestamp not recorded.",
          "language": "en",
          "status": "latest-source-isolated-browser-demonstration",
          "url": "https://apptiv.flash-ai.pro/workspace?lang=en&view=discover",
          "route": "/workspace?lang=en&view=discover",
          "captureBaseURL": "http://127.0.0.1:33405",
          "captureOrigin": "Existing native upstream Chromium QA screenshot retrieved through the connected GitHub artifact API; no new browser capture or workflow run.",
          "workflowRunId": 46717382125,
          "workflowRunURL": "https://github.com/Wonderself/Apptiv/actions/runs/46717382125",
          "workflowConclusion": "success",
          "artifactId": 15526621668,
          "artifactArchiveSHA256": "8def8830adfb1b73feae9a12809ad6242831e925106a4c6c303b4d399a819d3a",
          "artifactArchivePath": "public-wolt-replay-mobile.png",
          "captureScriptPath": "scripts/smoke-search-browser.mjs",
          "captureScriptGitBlob": "e3de425e2b0f7450c5f4f068a840ee7d9e4b11a2",
          "captureScriptURL": "https://github.com/Wonderself/Apptiv/blob/12f42300952ed4337c788932320352ff5c97a8bb/scripts/smoke-search-browser.mjs",
          "reportPath": "artifact/report.json",
          "reportSHA256": "3d5dd54ed72ae6d523b295fabffc1215de1061721b351f134f57a0569cc089d7",
          "limitations": "Real latest-source Chromium/React UI retained from CI, not captured from the online app. Isolated APIs/local profile. No synthetic employer or AI response is visible in this selected pair. First image shows explicitly prepared demo preferences. Second replays unchanged real public Wolt source rows captured 1 Dec13:42:49Z; missing work arrangement remains unknown. No live listing availability promise.",
          "processing": "None — original upstream PNG bytes unchanged.",
          "review": "Inspected original full image with view_image. Clean product UI, no SMOKE employer/test tokens, no private contacts, no fake AI answer; mobile viewport screenshot remains naturally scrolled.",
          "liveOriginCheckedAtUTC": "2026-12-02T18:56:05.533548+00:00",
          "liveOriginHTTPStatus": 200,
          "onlineRuntimeIdentity": "Unverified; /api/release is not available. Public origin frontend responds, but no signed-in browser capture or source-to-live hash binding was obtained.",
          "data": "Unmodified excerpt of a real Wolt public snapshot, captured2026-12-01T13:42:49Z, rendered by the latest actual frontend using isolated backend fixtures.",
          "deployedSourceEvidence": {
            "checkedAtUTC": "2026-12-02T19:05:04.597130+00:00",
            "latestObservedProductionWorkflow": {
              "url": "https://github.com/Wonderself/Apptiv/actions/runs/46718903606",
              "id": 46718903606,
              "sourceSha": "12f42300952ed4337c788932320352ff5c97a8bb",
              "conclusion": "success",
              "createdAt": "2026-12-01T18:47:50Z"
            },
            "artifact": {
              "id": 15525852703,
              "name": "apptiv-release-proofs-20261201-cv-search-12f4230",
              "sha256": "4c341497cbc64504333b7b0fab8f93ce865db895dc80c93216c3ba99951fb4e6",
              "member": "release-proof.json"
            },
            "verifiedRelease": {
              "kind": "APPTIV_VERIFIED_RELEASE",
              "sourceSha": "12f42300952ed4337c788932320352ff5c97a8bb",
              "verified": true,
              "verifiedAt": "2026-12-01T18:51:53.893Z",
              "imageId": "sha256:524288905534ac0d595899036c88afe5e2072c21a01c22e5b97bd5f0b97107c9",
              "deploymentUuid": "ei3mbps40bqeq5nmmd9gzbmk",
              "autoRollbackPerformed": false
            },
            "postReleaseQA": {
              "kind": "APPTIV_POST_RELEASE_QA",
              "ok": true,
              "sourceSha": "12f42300952ed4337c788932320352ff5c97a8bb",
              "verifiedAt": "2026-12-01T18:52:00.729Z"
            },
            "currentPublicHTTP": {
              "url": "https://apptiv.flash-ai.pro/",
              "status": 200,
              "scripts": [
                "/_next/static/chunks/rolldown-runtime-XKyaHtl9.js",
                "/_next/static/chunks/framework-CZYbymlE.js",
                "/_next/static/chunks/vinext-BOUSJgJR.js",
                "/_next/static/chunks/index-rHOOxWYk.js"
              ],
              "readinessURL": "https://apptiv.flash-ai.pro/api/health/ready",
              "readinessStatus": 200,
              "readinessBody": {
                "status": "ready"
              }
            },
            "scope": "A successful retained controlled-release receipt verifies that exact source12f4230 was deployed Dec1, with post-release checks. No later controlled-production workflow was observed in the recent100runs checked Dec2. Public site and readiness still HTTP200. Public readiness exposes no current commit stamp, so this is a deployment-receipt binding plus current reachability, not a newly authenticated live runtime probe. Screenshots remain original isolated local QA of that deployed source with API fixtures; they are not live-origin screenshots."
          }
        },
        "selectionReason": "Cleanest available latest-source UI views: illustrates explicit search preferences and honest missing-data review without cluttered SMOKE fixture strings or fabricated provider output. Both are narrow mobile views; a new authorized live workspace capture would be better.",
        "src": "assets/v49-19/screenshots/apptiv-real-listing-replay-20261201.png",
        "fullSrc": "assets/v49-19/screenshots/apptiv-real-listing-replay-20261201.png",
        "processing": {
          "transform": "None — exact original PNG bytes",
          "crop": false,
          "resized": false,
          "contentEdited": false,
          "generatedUI": false
        }
      }
    ],
    "href": "https://apptiv.flash-ai.pro/",
    "hrefByLanguage": {
      "en": "https://apptiv.flash-ai.pro/?lang=en",
      "fr": "https://apptiv.flash-ai.pro/?lang=fr",
      "he": "https://apptiv.flash-ai.pro/?lang=en"
    },
    "destinationNote": {
      "en": "",
      "fr": "",
      "he": "ממשק באנגלית"
    }
  },
  {
    "id": "mmax",
    "name": "MMAX",
    "href": "https://mmax.flash-ai.pro",
    "access": "public-capture",
    "screenshots": [
      {
        "id": "mmax-rankings-current",
        "src": "assets/v49-19/screenshots/mmax-rankings-top-20261201.png",
        "fullSrc": "assets/v49-19/screenshots/mmax-rankings-top-20261201.png",
        "width": 1440,
        "height": 1000,
        "fullWidth": 1440,
        "fullHeight": 1000,
        "bytes": 85882,
        "fullBytes": 85882,
        "sha256": "a2737be4a33412ffffec32506b05f6c86c09a13be9781c457d56affac60f5bd6",
        "fullSha256": "a2737be4a33412ffffec32506b05f6c86c09a13be9781c457d56affac60f5bd6",
        "type": "actual-screenshot",
        "functionalRole": "ufc-ranking-browser-and-current-categories",
        "caption": {
          "fr": "Classements UFC · aperçu (01/12/2026)",
          "en": "UFC rankings · preview (1 Dec 2026)",
          "he": "דירוגי UFC · תצוגה (1.12.2026)"
        },
        "alt": {
          "fr": "MMAX : interface anglaise des classements UFC, choix de l’année et de la catégorie de poids, liste de combattants et portraits sourcés lorsqu’une fiche est disponible.",
          "en": "MMAX: English UFC rankings interface, year and weight-category selection, fighter list and sourced portraits when a linked profile is available.",
          "he": "MMAX: ממשק דירוגי UFC באנגלית, בחירת שנה וקטגוריית משקל, רשימת לוחמים ודיוקנאות עם מקור כשקיים פרופיל מקושר."
        },
        "source": {
          "kind": "existing-qa-browser-capture-with-current-live-bundle-match",
          "repo": "Wonderself/mma",
          "repository": "Wonderself/mma",
          "repositoryCommit": "1b7e418214fe691e2c058da1280406c99541e908",
          "commit": "bf3bc4173cdde81d24a1618d7bf92c1423752789",
          "commitMeaning": "Exact source of the compiled frontend served locally during the retained native browser capture. The deployed merge source b2ac548f has an identical entry bundle, verified from the public origin on Dec2. This is not a new live-origin screenshot.",
          "date": "2026-12-01",
          "capturedDuringUTC": {
            "startedAt": "2026-12-01T18:41:29.307Z",
            "completedAt": "2026-12-01T18:44:02.940Z"
          },
          "status": "local-current-frontend-with-real-public-api",
          "url": "https://mmax.flash-ai.pro/",
          "version": "MMAX web58; entry-12e3752390dc5c6f5d99619cd1b43493.js",
          "runtimeVersion": "entry-12e3752390dc5c6f5d99619cd1b43493.js",
          "bundleSHA256": "58248efeef3d8a613055a27b71137d5eeaca702c84132489b85166c221cefc1f",
          "currentOnlineCheck": {
            "url": "https://mmax.flash-ai.pro/_expo/static/js/web/entry-12e3752390dc5c6f5d99619cd1b43493.js",
            "status": 200,
            "bytes": 3482924,
            "sha256": "58248efeef3d8a613055a27b71137d5eeaca702c84132489b85166c221cefc1f",
            "checkedAtUTC": "2026-12-02T18:57:04.924294+00:00"
          },
          "deployedSourceCommit": "b2ac548f37826ea12cf99d968c669f5cf4cfcc04",
          "captureOrigin": "Existing upstream read-only native-browser QA of the exact compiled current frontend with real public API data. No reconstructed interface, new browser, source mutation, fixture data or screenshot editing.",
          "transport": "Anonymous. Frontend files served locally under the simulated product origin; real public API GET/HEAD reads only. No private sessions, production writes or Auth.",
          "browser": "Upstream Chromium/Playwright native browser; no new browser capture in this portfolio update.",
          "evidence": "https://github.com/Wonderself/mma/blob/1b7e418214fe691e2c058da1280406c99541e908/docs/qa/visual-refresh-2026-12-01/gallery/README.md",
          "limitations": "The overall gallery retains FAIL_OR_INCOMPLETE because other pages encountered provider/Mapbox telemetry guards. These two selected cases have no provider failures or page errors. The captures are original Dec1 QA, not newly taken on Dec2. Sports values are displayed product data, not independently verified facts.",
          "language": "en",
          "sourcePath": "docs/qa/visual-refresh-2026-12-01/gallery/selected-captures/1440-en-rankings-top.png",
          "route": "/rankings",
          "routeIsTemplate": false,
          "viewport": {
            "width": 1440,
            "height": 1000,
            "deviceScaleFactor": 1
          },
          "case": "1440-en-rankings",
          "selectedCaseStatus": "PASS_VISUAL_READ_ONLY_LOCAL_CLIENT",
          "selectedCaseProviderFailures": [],
          "selectedCasePageErrors": []
        },
        "processing": {
          "transform": "None — exact original PNG bytes",
          "crop": false,
          "resized": false,
          "contentEdited": false,
          "generatedUI": false
        }
      },
      {
        "id": "mmax-fighter-mobile-current",
        "src": "assets/v49-19/screenshots/mmax-fighter-mobile-20261201.png",
        "fullSrc": "assets/v49-19/screenshots/mmax-fighter-mobile-20261201.png",
        "width": 320,
        "height": 844,
        "fullWidth": 320,
        "fullHeight": 844,
        "bytes": 42704,
        "fullBytes": 42704,
        "sha256": "5f0b0391cb1011e770cb17d452cfab7e46b5ad6815c3948cf1ab254474662c83",
        "fullSha256": "5f0b0391cb1011e770cb17d452cfab7e46b5ad6815c3948cf1ab254474662c83",
        "type": "actual-screenshot",
        "functionalRole": "mobile-public-fighter-profile-and-source-credit",
        "caption": {
          "fr": "Fiche combattant mobile · aperçu (01/12/2026)",
          "en": "Mobile fighter profile · preview (1 Dec 2026)",
          "he": "פרופיל לוחם בנייד · תצוגה (1.12.2026)"
        },
        "alt": {
          "fr": "MMAX : fiche mobile d’Ilia Topuria en français, en-tête complet, portrait chargé crédité à ESPN, catégorie et palmarès affichés par le produit.",
          "en": "MMAX: French mobile Ilia Topuria profile, complete header, loaded portrait credited to ESPN, division and record displayed by the product.",
          "he": "MMAX: פרופיל איליה טופוריה בצרפתית בנייד, כותרת מלאה, דיוקן טעון עם קרדיט ל־ESPN, קטגוריה ומאזן שמציג המוצר."
        },
        "source": {
          "kind": "existing-qa-browser-capture-with-current-live-bundle-match",
          "repo": "Wonderself/mma",
          "repository": "Wonderself/mma",
          "repositoryCommit": "1b7e418214fe691e2c058da1280406c99541e908",
          "commit": "bf3bc4173cdde81d24a1618d7bf92c1423752789",
          "commitMeaning": "Exact source of the compiled frontend served locally during the retained native browser capture. The deployed merge source b2ac548f has an identical entry bundle, verified from the public origin on Dec2. This is not a new live-origin screenshot.",
          "date": "2026-12-01",
          "capturedDuringUTC": {
            "startedAt": "2026-12-01T18:41:29.307Z",
            "completedAt": "2026-12-01T18:44:02.940Z"
          },
          "status": "local-current-frontend-with-real-public-api",
          "url": "https://mmax.flash-ai.pro/",
          "version": "MMAX web58; entry-12e3752390dc5c6f5d99619cd1b43493.js",
          "runtimeVersion": "entry-12e3752390dc5c6f5d99619cd1b43493.js",
          "bundleSHA256": "58248efeef3d8a613055a27b71137d5eeaca702c84132489b85166c221cefc1f",
          "currentOnlineCheck": {
            "url": "https://mmax.flash-ai.pro/_expo/static/js/web/entry-12e3752390dc5c6f5d99619cd1b43493.js",
            "status": 200,
            "bytes": 3482924,
            "sha256": "58248efeef3d8a613055a27b71137d5eeaca702c84132489b85166c221cefc1f",
            "checkedAtUTC": "2026-12-02T18:57:04.924294+00:00"
          },
          "deployedSourceCommit": "b2ac548f37826ea12cf99d968c669f5cf4cfcc04",
          "captureOrigin": "Existing upstream read-only native-browser QA of the exact compiled current frontend with real public API data. No reconstructed interface, new browser, source mutation, fixture data or screenshot editing.",
          "transport": "Anonymous. Frontend files served locally under the simulated product origin; real public API GET/HEAD reads only. No private sessions, production writes or Auth.",
          "browser": "Upstream Chromium/Playwright native browser; no new browser capture in this portfolio update.",
          "evidence": "https://github.com/Wonderself/mma/blob/1b7e418214fe691e2c058da1280406c99541e908/docs/qa/visual-refresh-2026-12-01/gallery/README.md",
          "limitations": "The overall gallery retains FAIL_OR_INCOMPLETE because other pages encountered provider/Mapbox telemetry guards. These two selected cases have no provider failures or page errors. The captures are original Dec1 QA, not newly taken on Dec2. Sports values are displayed product data, not independently verified facts.",
          "language": "fr",
          "sourcePath": "docs/qa/visual-refresh-2026-12-01/gallery/selected-captures/320-fr-fighter-top.png",
          "route": "/fighter/[id]",
          "routeIsTemplate": true,
          "viewport": {
            "width": 320,
            "height": 844,
            "deviceScaleFactor": 1
          },
          "case": "320-fr-fighter",
          "selectedCaseStatus": "PASS_VISUAL_READ_ONLY_LOCAL_CLIENT",
          "selectedCaseProviderFailures": [],
          "selectedCasePageErrors": []
        },
        "processing": {
          "transform": "None — exact original PNG bytes",
          "crop": false,
          "resized": false,
          "contentEdited": false,
          "generatedUI": false
        }
      }
    ],
    "hrefByLanguage": {
      "en": "https://mmax.flash-ai.pro/?lang=en",
      "fr": "https://mmax.flash-ai.pro/?lang=fr",
      "he": "https://mmax.flash-ai.pro/?lang=en"
    },
    "destinationNote": {
      "en": "",
      "fr": "",
      "he": "ממשק באנגלית"
    }
  },
  {
    "id": "kodkod",
    "portfolioGroup": "games",
    "name": "Kodkod",
    "image": "assets/v48/screenshots/kodkod-home-preview.webp",
    "imageWidth": 600,
    "imageHeight": 375,
    "href": "https://kodkod.smadja99.chatgpt.site/",
    "visualKind": "actual-screenshot",
    "access": "public-website",
    "demoType": null,
    "demoAssets": [],
    "demoKey": null,
    "demoAvailable": false,
    "screenshots": [
      {
        "id": "kodkod-home",
        "src": "assets/v48/screenshots/kodkod-home-preview.webp",
        "width": 600,
        "height": 375,
        "fullSrc": "assets/v48/screenshots/kodkod-home.jpg",
        "fullWidth": 1200,
        "fullHeight": 750,
        "type": "actual-screenshot",
        "functionalRole": "driving-theory-game-home-and-personal-garage",
        "caption": {
          "fr": "Accueil du jeu · interface en français",
          "en": "Game home · French interface",
          "he": "מסך הבית של המשחק · ממשק בצרפתית"
        },
        "alt": {
          "fr": "Écran d’accueil de Kodkod : New York de nuit, avatar illustré, voiture turquoise et bouton pour lancer une série de questions.",
          "en": "Kodkod home screen: New York at night, illustrated avatar, turquoise car and a button to start a set of questions.",
          "he": "מסך הבית של Kodkod: ניו יורק בלילה, דמות מאוירת, מכונית טורקיז וכפתור להתחלת סדרת שאלות."
        },
        "source": {
          "kind": "sites-production-deployment-capture",
          "url": "https://tete-au-volant.smadja99.chatgpt.site/",
          "route": "/",
          "status": "production",
          "date": "2026-11-29T21:02:29.355763+00:00",
          "dateKind": "Deployment completion timestamp; exact screenshot capture time not exposed by Sites.",
          "commit": "fea720323afae8acae1996f8fd4e656758515b00",
          "version": "Kodkod V13",
          "language": "fr",
          "viewport": {
            "width": 1200,
            "height": 750
          },
          "evidence": "assets/v48/screenshots/KODKOD-PROVENANCE.json#kodkod-home",
          "captureOrigin": "Native Sites deployment screenshot returned by the completed V13 publication.",
          "captureAsset": "sediment://file_000000003c888212b4dcd68f674ee15f",
          "session": "Session details are not exposed by Sites. Image visually reviewed: illustrated default face; no player photo, personal identity or account details visible.",
          "originalDimensions": [
            1200,
            750
          ],
          "originalSHA256": "d9a0384a07a23c8e111b74db00ccbcada77ea43f5928204abddb93d05490690f",
          "transform": "Full JPEG copied byte for byte. Preview resized to600×375 and encoded as WebP quality60 from the same JPEG; no crop, overlay or editorial content change."
        },
        "sha256": "2b149e9a6a422ef36f1dc93e6873e4d8de6a2381708ec316b2753e4bac6d096a",
        "fullSha256": "d9a0384a07a23c8e111b74db00ccbcada77ea43f5928204abddb93d05490690f",
        "bytes": 19004,
        "fullBytes": 123260
      }
    ],
    "screenshotsState": "verified-pair",
    "sourceMissing": null,
    "hrefByLanguage": {
      "en": "https://kodkod.smadja99.chatgpt.site/",
      "fr": "https://kodkod.smadja99.chatgpt.site/",
      "he": "https://kodkod.smadja99.chatgpt.site/"
    },
    "destinationNote": {
      "en": "Language follows your question bank",
      "fr": "La langue suit votre banque de questions",
      "he": "השפה נקבעת לפי מאגר השאלות"
    }
  },
  {
    "id": "trapeze",
    "portfolioGroup": "games",
    "name": "Trapeze Stars",
    "href": "https://wonderself.github.io/trapeze/",
    "access": "public-game",
    "screenshots": [
      {
        "id": "trapeze-menu-20261201",
        "src": "assets/v49-17/screenshots/trapeze-menu-20261201.png",
        "fullSrc": "assets/v49-17/screenshots/trapeze-menu-20261201.png",
        "width": 1280,
        "height": 800,
        "fullWidth": 1280,
        "fullHeight": 800,
        "bytes": 935956,
        "fullBytes": 935956,
        "sha256": "592222d2c855810fe6d9bc90b47285cbf4572e9d918b201d5387c33dcf3c5204",
        "fullSha256": "592222d2c855810fe6d9bc90b47285cbf4572e9d918b201d5387c33dcf3c5204",
        "type": "actual-screenshot",
        "functionalRole": "game-home-and-native-pixel-character-selection",
        "caption": {
          "fr": "Accueil · personnages Pixel14 (01/12/2026)",
          "en": "Home · Pixel14 characters (1 Dec 2026)",
          "he": "דף הבית · דמויות Pixel14 (1.12.2026)"
        },
        "alt": {
          "fr": "Trapeze Stars : accueil 3D de la marina, Marc et Claire en personnages pixelisés, choix du spectacle et bouton Play.",
          "en": "Trapeze Stars: 3D marina home with pixel characters Marc and Claire, show selection and the Play button.",
          "he": "Trapeze Stars: מסך פתיחה במרינה בתלת־ממד, מארק וקלייר כדמויות פיקסל, בחירת מופע וכפתור Play."
        },
        "source": {
          "kind": "existing-github-actions-artifact",
          "repo": "Wonderself/trapeze",
          "repository": "Wonderself/trapeze",
          "commit": "580875310d2a68058bcc82d0f3256f4c62b951cd",
          "branch": "main",
          "date": "2026-12-01",
          "runId": 46715619454,
          "runConclusion": "success",
          "artifactId": 15525226824,
          "artifactName": "trapeze-visual-audit-site",
          "artifactCreatedAt": "2026-12-01T18:45:11Z",
          "artifactSHA256": "bc24e09ef8b5d124553e2b833cbc23cbbebf6e1cd40002e2140d680d531a32cb",
          "url": "https://wonderself.github.io/trapeze/",
          "captureOrigin": "Existing upstream CI screenshots of the actual built application, with native-input checks. Downloaded and visually inspected for this portfolio update; no new browser, capture, workflow run or gameplay.",
          "runtimeVersion": "assets/index-CPqcS6U_.js",
          "bundleSHA256": "b953266ae0acd47d29282bf384acde56f807f9f23b33a5448726904911780995",
          "liveBundleVerified": {
            "url": "https://wonderself.github.io/trapeze/assets/index-CPqcS6U_.js",
            "status": 200,
            "bytes": 55858,
            "sha256": "b953266ae0acd47d29282bf384acde56f807f9f23b33a5448726904911780995",
            "date": "2026-12-01",
            "note": "Current public JS bytes equal bundle hash in both retained capture reports; this is a bounded HTTP identity check, not new browser QA."
          },
          "version": "Pixel14; assets/index-CPqcS6U_.js",
          "language": "en",
          "runUrl": "https://github.com/Wonderself/trapeze/actions/runs/46715619454",
          "route": "/",
          "status": "current-upstream-ci-build-with-live-bundle-match",
          "browser": "Upstream CI native-input browser capture; no new portfolio browser run.",
          "member": "pages/menu-marina-1280x800.png",
          "evidence": "https://github.com/Wonderself/trapeze/actions/runs/46715619454 · pages/site-smoke.json; PASS",
          "viewport": {
            "width": 1280,
            "height": 800,
            "deviceScaleFactor": 1
          },
          "limitations": "Fixed-step CI rendering and native inputs do not establish human gameplay or physical-device frame rate."
        },
        "processing": {
          "transform": "None — exact original PNG bytes",
          "crop": false,
          "resized": false,
          "contentEdited": false,
          "generatedUI": false
        }
      },
      {
        "id": "trapeze-game-desktop-20261201",
        "src": "assets/v49-19/screenshots/trapeze-game-desktop-20261201.png",
        "fullSrc": "assets/v49-19/screenshots/trapeze-game-desktop-20261201.png",
        "width": 1280,
        "height": 720,
        "fullWidth": 1280,
        "fullHeight": 720,
        "bytes": 741083,
        "fullBytes": 741083,
        "sha256": "648a5af177d574eca9fae2f5569ac6a90941388688e46cfe578b68037a67e9f9",
        "fullSha256": "648a5af177d574eca9fae2f5569ac6a90941388688e46cfe578b68037a67e9f9",
        "type": "actual-screenshot",
        "functionalRole": "gameplay-native-pixel-character-desktop",
        "caption": {
          "fr": "Partie · personnage pixelisé et figures (01/12/2026)",
          "en": "Gameplay · pixel character and aerial moves (1 Dec 2026)",
          "he": "משחק · דמות פיקסל ותרגילים באוויר (1.12.2026)"
        },
        "alt": {
          "fr": "Trapeze Stars : Claire pixelisée en plein saut au-dessus de la marina, avec les petites commandes de figures sur ordinateur et le pélican du jeu.",
          "en": "Trapeze Stars: pixel character Claire mid-flight above the marina, with compact desktop aerial-move controls and the game’s pelican.",
          "he": "Trapeze Stars: קלייר כדמות פיקסל באמצע קפיצה מעל המרינה, עם פקדי תרגילים קטנים למחשב והשקנאי של המשחק."
        },
        "source": {
          "kind": "existing-github-actions-artifact",
          "repo": "Wonderself/trapeze",
          "repository": "Wonderself/trapeze",
          "commit": "580875310d2a68058bcc82d0f3256f4c62b951cd",
          "branch": "main",
          "date": "2026-12-01",
          "runId": 46715619454,
          "runConclusion": "success",
          "artifactId": 15525226824,
          "artifactName": "trapeze-visual-audit-site",
          "artifactCreatedAt": "2026-12-01T18:45:11Z",
          "artifactSHA256": "bc24e09ef8b5d124553e2b833cbc23cbbebf6e1cd40002e2140d680d531a32cb",
          "url": "https://wonderself.github.io/trapeze/",
          "captureOrigin": "Existing upstream CI screenshots of the actual built application, with native-input checks. Downloaded and visually inspected for this portfolio update; no new browser, capture, workflow run or gameplay.",
          "runtimeVersion": "assets/index-CPqcS6U_.js",
          "bundleSHA256": "b953266ae0acd47d29282bf384acde56f807f9f23b33a5448726904911780995",
          "liveBundleVerified": {
            "url": "https://wonderself.github.io/trapeze/assets/index-CPqcS6U_.js",
            "status": 200,
            "bytes": 55858,
            "sha256": "b953266ae0acd47d29282bf384acde56f807f9f23b33a5448726904911780995",
            "date": "2026-12-02",
            "note": "Current public JS bytes equal bundle hash in both retained capture reports; this is a bounded HTTP identity check, not new browser QA."
          },
          "version": "Pixel14; assets/index-CPqcS6U_.js",
          "language": "en",
          "runUrl": "https://github.com/Wonderself/trapeze/actions/runs/46715619454",
          "route": "/",
          "status": "current-upstream-ci-build-with-live-bundle-match",
          "browser": "Upstream CI native-input browser capture; no new portfolio browser run.",
          "member": "pages/figures-active-1280x720.png",
          "evidence": "https://github.com/Wonderself/trapeze/actions/runs/46715619454 · pages/site-smoke.json; PASS, failures0, bundle verified. Original artifact member preserves full desktop game frame.",
          "viewport": {
            "width": 1280,
            "height": 720,
            "deviceScaleFactor": 1
          },
          "limitations": "Fixed-step CI rendering and native inputs do not establish human gameplay or physical-device frame rate.",
          "httpRevalidatedAt": "2026-12-02",
          "qualityReview": "Original PNG visually inspected on 2 Dec: complete Pixel14 desktop scene, visible character and environment, compact HUD. Selected over the previous touch landscape image because its large touch buttons obscured the scene."
        },
        "processing": {
          "transform": "None — exact original native PNG bytes",
          "crop": false,
          "resized": false,
          "contentEdited": false,
          "generatedUI": false
        }
      }
    ],
    "hrefByLanguage": {
      "en": "https://wonderself.github.io/trapeze/",
      "fr": "https://wonderself.github.io/trapeze/",
      "he": "https://wonderself.github.io/trapeze/"
    },
    "destinationNote": {
      "en": "",
      "fr": "Interface en anglais",
      "he": "ממשק באנגלית"
    }
  },
  {
    "id": "eternal-jew",
    "portfolioGroup": "games",
    "name": "Les 100 plus grandes batailles de l’histoire",
    "href": "https://eternal-odyssey-game.smadja99.chatgpt.site/",
    "access": "restricted-site",
    "screenshots": [
      {
        "id": "batailles-home",
        "src": "assets/v49-12/games/batailles-native-v25.jpg",
        "fullSrc": "assets/v49-12/games/batailles-native-v25.jpg",
        "width": 1200,
        "height": 750,
        "fullWidth": 1200,
        "fullHeight": 750,
        "bytes": 106520,
        "fullBytes": 106520,
        "sha256": "8e236ff28aa45f9ec068af2d4e43172675f4b7ab8a0dbd7acc9e77e8ca6a4ba8",
        "fullSha256": "8e236ff28aa45f9ec068af2d4e43172675f4b7ab8a0dbd7acc9e77e8ca6a4ba8",
        "type": "actual-screenshot",
        "functionalRole": "historical-battle-selection",
        "caption": {
          "fr": "Accueil · V25 · interface en anglais",
          "en": "Home · V25 · English interface",
          "he": "מסך הבית · V25 · ממשק באנגלית"
        },
        "alt": {
          "fr": "100 Battles in History : accueil de la version 25 en anglais, avec Waterloo et la Normandie, les actions Jouer et Lire l’histoire, et la navigation vers le musée.",
          "en": "100 Battles in History: version 25 home in English, with Waterloo and Normandy, Play and Read the story actions, and museum navigation.",
          "he": "100 Battles in History: מסך הבית של גרסה 25 באנגלית, עם ווטרלו ונורמנדי, פעולות משחק וקריאת הסיפור וניווט למוזיאון."
        },
        "source": {
          "siteId": "appgprj_6b0da3326df8819182bbca0aeb2900df",
          "commit": "282722ea9598f1549cf8213fea5b0676db0577e3",
          "version": 25,
          "versionId": "appgprj_6b0da3326df8819182bbca0aeb2900df~appgver_efc3ea1d9ab88191bcd86d999833a4a4",
          "deploymentId": "appgdep_6b0ee6f490248191a5d91741f5b5629b",
          "status": "succeeded",
          "access": "custom",
          "kind": "sites-native-publication-screenshot",
          "url": "https://eternal-odyssey-game.smadja99.chatgpt.site",
          "date": "2026-12-01T15:25:52.986159+00:00",
          "dateMeaning": "Native deployment updated_at; exact capture instant is not exposed.",
          "language": "en",
          "captureAsset": "sediment://file_00000000fef081f89a9c4a392cbb2dcf",
          "captureOrigin": "Original automatic Sites publication screenshot, downloaded unchanged. No generated interface or fixture injection.",
          "evidence": "assets/v49-12/games/GAMES.json#eternal-jew",
          "originalDimensions": [
            1200,
            750
          ],
          "originalSHA256": "8e236ff28aa45f9ec068af2d4e43172675f4b7ab8a0dbd7acc9e77e8ca6a4ba8",
          "crop": null,
          "transform": "None. Original JPEG bytes copied unchanged; preview and fullSrc reference the same original.",
          "privacy": "No account identifier or private personal data is visible. Original Site access remains restricted."
        }
      }
    ],
    "hrefByLanguage": {
      "en": "https://eternal-odyssey-game.smadja99.chatgpt.site/",
      "fr": "https://eternal-odyssey-game.smadja99.chatgpt.site/",
      "he": "https://eternal-odyssey-game.smadja99.chatgpt.site/"
    },
    "destinationNote": {
      "fr": "Sélecteur de langue dans le jeu · capture en anglais",
      "en": "In-game language selector · English capture",
      "he": "בחירת שפה בתוך המשחק · צילום באנגלית"
    }
  },
  {
    "id": "storia",
    "portfolioGroup": "games",
    "name": "Storia",
    "href": "https://storia-studio-mx3fxrv3.smadja99.chatgpt.site/",
    "access": "restricted-site",
    "screenshots": [
      {
        "id": "storia-library",
        "src": "assets/v49-12/games/storia-native-v15.jpg",
        "fullSrc": "assets/v49-12/games/storia-native-v15.jpg",
        "width": 1200,
        "height": 750,
        "fullWidth": 1200,
        "fullHeight": 750,
        "bytes": 135733,
        "fullBytes": 135733,
        "sha256": "57bbfa7c25a33826317f85c928b7bf1499eb8064e61ae5eb179d0ed1fa4406cf",
        "fullSha256": "57bbfa7c25a33826317f85c928b7bf1499eb8064e61ae5eb179d0ed1fa4406cf",
        "type": "actual-screenshot",
        "functionalRole": "illustrated-interactive-story-library",
        "caption": {
          "fr": "Bibliothèque illustrée · capture V15",
          "en": "Illustrated library · V15 capture",
          "he": "ספרייה מאוירת · צילום V15"
        },
        "alt": {
          "fr": "Storia : bibliothèque illustrée de la version 15, avec recherche, catégories de récits, sélection des héros et cartes d’histoires en français.",
          "en": "Storia: the version 15 illustrated library, with search, story categories, hero selection and French-language story cards.",
          "he": "Storia: הספרייה המאוירת בגרסה 15, עם חיפוש, קטגוריות סיפורים, בחירת גיבורים וכרטיסי סיפורים בצרפתית."
        },
        "source": {
          "siteId": "appgprj_6b0d9a5d945c8191992fad12c877adb8",
          "commit": "5be2860d74fb412336efa62717649a0f1d2e43d5",
          "version": 15,
          "versionId": "appgprj_6b0d9a5d945c8191992fad12c877adb8~appgver_4d647d72a8cc8191b8a8bcdb1f390e9b",
          "deploymentId": "appgdep_6b0f03705d6081919bc75c0d37810366",
          "status": "succeeded",
          "access": "custom",
          "kind": "sites-native-publication-screenshot",
          "url": "https://storia-studio-mx3fxrv3.smadja99.chatgpt.site",
          "date": "2026-12-01T17:27:29.201763+00:00",
          "dateMeaning": "Native deployment updated_at; exact capture instant is not exposed.",
          "language": "fr",
          "captureAsset": "sediment://file_00000000e4ac8212831460a8643bc225",
          "captureOrigin": "Original automatic Sites publication screenshot, downloaded unchanged. No generated interface or fixture injection.",
          "evidence": "assets/v49-12/games/GAMES.json#storia",
          "originalDimensions": [
            1200,
            750
          ],
          "originalSHA256": "57bbfa7c25a33826317f85c928b7bf1499eb8064e61ae5eb179d0ed1fa4406cf",
          "crop": null,
          "transform": "None. Original JPEG bytes copied unchanged; preview and fullSrc reference the same original.",
          "privacy": "No account identifier or private personal data is visible. Original Site access remains restricted.",
          "limitations": "Current product version is V17. V16 and V17 automatic screenshots are blank dark frames; V15 is the latest valid inspected publication image."
        }
      }
    ],
    "hrefByLanguage": {
      "en": "https://storia-studio-mx3fxrv3.smadja99.chatgpt.site/",
      "fr": "https://storia-studio-mx3fxrv3.smadja99.chatgpt.site/",
      "he": "https://storia-studio-mx3fxrv3.smadja99.chatgpt.site/"
    },
    "destinationNote": {
      "fr": "Interface en français",
      "en": "French interface",
      "he": "ממשק בצרפתית"
    }
  }
]);
export const COPY=Object.freeze({
  "fr": {
    "lang": "fr",
    "dir": "ltr",
    "name": "Emmanuel Smadja",
    "descriptor": "Chef de projet IA",
    "projects": "Applications",
    "about": "À propos",
    "contact": "Contact",
    "language": "Langue",
    "heroKicker": "Chef de projet IA",
    "heroTitle": "Votre IA sur mesure",
    "heroIntro": "Nous choisissons ensemble une tâche urgente. En quelques jours, je peux livrer un premier outil utilisable au quotidien par votre équipe.",
    "heroAction": "Parlons de votre besoin",
    "projectsKicker": "Applications et jeux",
    "projectsTitle": "Des applications, des usages",
    "projectsIntro": "",
    "aboutKicker": "À propos",
    "aboutTitle": "Relier les idées et leur réalisation.",
    "aboutLead": "Chef de projet et spécialiste des produits IA.",
    "aboutBody": "Je travaille avec les personnes qui utiliseront le logiciel, du premier échange jusqu’à sa mise en service.",
    "portraitAlt": "Portrait d’Emmanuel Smadja",
    "location": "Tel Aviv · Paris",
    "contactKicker": "Contact",
    "contactTitle": "Et si nous construisions la suite ?",
    "contactIntro": "Un outil, une formation, un partenariat : parlons de votre besoin.",
    "email": "Écrire un message",
    "call": "Me téléphoner",
    "close": "Fermer",
    "back": "Toutes les solutions",
    "forWho": "Pour qui",
    "example": "Un exemple",
    "availability": "Accès",
    "sourceLabel": "Source des images",
    "newTab": "nouvel onglet",
    "demoClose": "Fermer l’exemple",
    "demoFailure": "Aperçu indisponible.",
    "emailSubject": "Application, IA ou formation",
    "projectsById": {
      "cinegeny": {
        "category": "Création guidée de bandes-annonces",
        "tagline": "La création à la portée de tous les niveaux.",
        "description": "CineGeny rend la création de bandes-annonces simple, quel que soit votre niveau. Partez d’une idée, suivez les étapes guidées et ajustez les plans, la voix, la musique et le montage. Le Studio rassemble vos choix créatifs ; le catalogue permet de découvrir les réalisations d’autres créateurs.",
        "status": "Studio et assistant IA privé",
        "linkLabel": "Demander une démo",
        "secondary": "",
        "connection": {
          "label": "Assistant AISmad privé et installé",
          "text": "Son LLM privé, entraîné sur CineGeny et le cinéma, utilise la même infrastructure AISmad pour vous guider dans le Studio.",
          "target": "#project-aismad"
        }
      },
      "aismad": {
        "category": "LLM privé sur mesure",
        "tagline": "Votre LLM, sur mesure.",
        "description": "AISmad est un LLM sur mesure, entraîné pour vos besoins et hébergé sur un serveur privé. Il lit vos documents et données dans un environnement sécurisé en circuit fermé pour répondre à vos questions et vous assister. Fichiers, conversations et contexte restent organisés par projet.",
        "status": "Connexion requise · démonstration locale présentée",
        "linkLabel": "Découvrir AISmad",
        "secondary": "Atelier est le nom de son interface documentaire.",
        "connection": {
          "label": "Installé dans CineGeny",
          "text": "La même infrastructure privée AISmad fait fonctionner l’assistant cinéma installé dans CineGeny.",
          "target": "#project-cinegeny"
        },
        "capabilities": [
          "Vos données",
          "Serveur privé",
          "IA sur mesure"
        ]
      },
      "regis": {
        "category": "Recherche de financements",
        "tagline": "Relier la recherche d’une aide à la préparation du dossier.",
        "description": "DIGITUP aide à trouver des financements et des aides dans dix pays. Recherchez par mot-clé, filtrez subventions, prestations, prêts et investisseurs, puis consultez les conditions auprès de l’organisme d’origine. La recherche est gratuite, sans commission sur les aides obtenues.",
        "status": "Recherche publique gratuite · dix pays",
        "linkLabel": "Découvrir DIGITUP",
        "secondary": "Les organismes d’origine confirment les critères et les conditions actuelles."
      },
      "apptiv": {
        "category": "Assistant de recherche d’emploi",
        "tagline": "Conseils, recherche et suivi d’emploi.",
        "description": "APPTIV vous aide à préparer votre CV, définir vos critères et rechercher des opportunités. Les offres compatibles et les informations à vérifier restent distinctes. Candidatures, contacts, relances et entretiens se suivent dans un même espace, avec chaque envoi sous votre contrôle.",
        "status": "Inscription gratuite · Connexion requise",
        "linkLabel": "Découvrir APPTIV",
        "secondary": ""
      },
      "mmax": {
        "category": "Univers MMA et salles de sport",
        "tagline": "Suivre le sport. Trouver où s’entraîner.",
        "description": "MMAX permet de suivre le MMA et de trouver une salle où s’entraîner. Retrouvez combattants, palmarès, statistiques, événements et résultats, puis explorez les salles sur une carte ou en liste. Les portraits sont crédités lorsqu’ils sont disponibles ; un compte permet de suivre et d’enregistrer des publications.",
        "status": "Application web publique · Compte pour les fonctions personnelles",
        "linkLabel": "Explorer MMAX",
        "secondary": ""
      },
      "trapeze": {
        "category": "Jeu sur mesure",
        "tagline": "Un jeu sur mesure, créé à la demande.",
        "description": "Trapeze Stars est un jeu sur mesure, créé à la demande. Personnages, univers, figures aériennes et commandes au clavier ou au toucher répondent à un projet précis. Cette même approche permet de réaliser de nombreux mini-jeux personnalisés pour une marque, un événement, une formation ou une idée à concrétiser.",
        "status": "Jouer dans le navigateur · Clavier et tactile",
        "linkLabel": "Jouer à Trapeze Stars",
        "secondary": ""
      },
      "kodkod": {
        "category": "Code de la route · jeu pédagogique",
        "tagline": "Apprendre le code de la route en jouant.",
        "description": "Kodkod permet d’apprendre et de réviser le code de la route en jouant. Séries courtes, explications et révisions espacées aident à corriger ses erreurs. Portrait personnalisé, récompenses et voitures à débloquer rythment la progression. Chaque banque précise le pays, la langue et la couverture des questions.",
        "secondary": "Chaque banque précise son pays, ses sources et les limites de sa couverture.",
        "status": "Application web publique",
        "linkLabel": "Jouer à Kodkod",
        "displayCaptions": [
          "Accueil français · V13"
        ]
      },
      "eternal-jew": {
        "category": "Jeu et découverte historique",
        "tagline": "Cent batailles, des siècles à explorer.",
        "description": "Explorez 100 grandes batailles, de l’Antiquité au XXe siècle. Choisissez une bataille, jouez et découvrez son récit historique. Un musée prolonge l’exploration.",
        "status": "Aperçu privé · Accès réservé",
        "linkLabel": "Découvrir le jeu",
        "secondary": "",
        "name": "Les 100 batailles de l’histoire"
      },
      "storia": {
        "category": "Histoires interactives et création",
        "tagline": "Une histoire. Tes choix.",
        "description": "Une bibliothèque d’histoires illustrées où vos choix changent la suite. Explorez les univers, retrouvez vos favoris et choisissez vos héros. Le studio permet aussi de personnaliser les personnages et les récits.",
        "status": "Aperçu privé · Accès réservé",
        "linkLabel": "Découvrir le jeu",
        "secondary": ""
      }
    },
    "screenshotsTitle": "Captures d’écran",
    "enlargeScreenshot": "Agrandir la capture",
    "screenshotsPending": "Captures indisponibles",
    "featureKicker": "À la une",
    "featureCreationTitle": "Création guidée",
    "featureCreation": "QCM, assistance et progression ludique pour créer sa vidéo.",
    "featureCompetitionTitle": "Concours en préparation",
    "featureCompetition": "Concours en préparation : bandes-annonces, films, vidéos et publicités.",
    "solutionsTitle": "Des applications, des usages",
    "solutionsIntro": "",
    "featureAction": "Découvrir CineGeny",
    "servicesNav": "Services",
    "servicesKicker": "Pour les entreprises",
    "servicesTitle": "Du cadrage à la mise en service.",
    "servicesIntro": "Je pars d’un cas réel avec les personnes qui font le travail. Nous repérons ce qui leur prend du temps et définissons ce que la première version doit permettre de faire.",
    "serviceBuildTitle": "Créer un outil adapté à votre métier",
    "serviceBuildBody": "Je développe une première version, la relie à vos outils et la teste avec votre équipe. Par exemple, une demande reçue par e-mail peut devenir une fiche préremplie qu’un collègue valide en un clic.",
    "serviceSupportTitle": "Déployer un modèle de langage privé",
    "serviceSupportBody": "Je déploie sur votre infrastructure un grand modèle de langage (LLM) open source que j’adapte à vos usages. Grâce à la génération augmentée par recherche (RAG), il peut répondre à partir de vos documents. J’optimise l’inférence pour réduire le temps de réponse et la mémoire nécessaire.",
    "serviceTrainingTitle": "Former les équipes",
    "serviceTrainingBody": "Je forme votre équipe sur ses propres cas. Après la mise en service, ses retours guident les ajustements et le choix des prochaines fonctionnalités.",
    "servicesAction": "Parlons ensemble",
    "enlargeImage": "Agrandir l’image",
    "editorialImagesTitle": "Photos d’illustration",
    "headerRole": "Chef de projet IA",
    "heroPrimary": "Explorer les projets",
    "heroSecondary": "Parlons ensemble",
    "navigation": "Navigation principale",
    "home": "Emmanuel Smadja, accueil",
    "skip": "Aller aux applications",
    "credits": "Crédits",
    "enlarge": "Agrandir",
    "openImage": "Ouvrir le fichier original",
    "enlargeLabel": "Agrandir la capture",
    "dayAlt": "Sarona et les tours de Tel Aviv à la lumière du jour",
    "nightAlt": "Les tours illuminées de Tel Aviv la nuit",
    "imageSource": "Sources et crédits des images",
    "heroTitleLine1": "Votre IA",
    "heroTitleLine2": "sur mesure.",
    "documentsLabel": "Documents",
    "questionLabel": "Question",
    "sourcesLabel": "Réponse et sources",
    "compareLabel": "Comparer les offres",
    "chooseLabel": "Choisir son CV",
    "trackLabel": "Suivre ses candidatures",
    "workTitle": "Des applications, des usages.",
    "workIntro": "Une sélection de projets à découvrir et à examiner.",
    "workKicker": "Sélection de projets",
    "viewProject": "Explorer le projet",
    "inspectProjects": "Captures et détails des projets",
    "backToProject": "Retour au projet",
    "libraryHint": "Les captures originales de chaque application restent accessibles ici.",
    "projectContact": "Parler de ce projet",
    "projectDetails": "Détails du projet",
    "heroMediaLabel": "CineGeny · création vidéo",
    "previewError": "L’aperçu reste accessible dans les détails du projet.",
    "openDetails": "Ouvrir les détails",
    "original": "Original",
    "selectedProject": "Projet sélectionné",
    "heroContext": "Applications - Solutions sur mesure - Jeux",
    "visitSite": "Voir le site",
    "newTabHint": "s’ouvre dans un nouvel onglet"
  },
  "en": {
    "lang": "en",
    "dir": "ltr",
    "name": "Emmanuel Smadja",
    "descriptor": "AI product lead",
    "projects": "Apps",
    "about": "About",
    "contact": "Contact",
    "language": "Language",
    "heroKicker": "AI product lead",
    "heroTitle": "Custom AI for your team",
    "heroIntro": "Together we pick one urgent task. In a few days, I can build a first version your team can use in its daily work.",
    "heroAction": "Discuss your needs",
    "projectsKicker": "Apps and games",
    "projectsTitle": "Apps and what they do",
    "projectsIntro": "",
    "aboutKicker": "About",
    "aboutTitle": "Connecting ideas and delivery.",
    "aboutLead": "Project manager and AI product expert.",
    "aboutBody": "I work alongside the people who will use the software, from the first conversation to the day it goes live.",
    "portraitAlt": "Portrait of Emmanuel Smadja",
    "location": "Tel Aviv · Paris",
    "contactKicker": "Contact",
    "contactTitle": "What shall we build next?",
    "contactIntro": "A tool, training or a partnership: let’s talk about your needs.",
    "email": "Send an email",
    "call": "Call me",
    "close": "Close",
    "back": "All solutions",
    "forWho": "Who it’s for",
    "example": "An example",
    "availability": "Access",
    "sourceLabel": "Image source",
    "newTab": "new tab",
    "demoClose": "Close the example",
    "demoFailure": "Preview unavailable.",
    "emailSubject": "Apps, AI or training",
    "projectsById": {
      "cinegeny": {
        "category": "Guided trailer creation",
        "tagline": "Trailer creation for every level.",
        "description": "CineGeny makes trailer creation easy for every skill level. Start with an idea, follow guided steps and refine the suggested shots, voice, music and editing. The Studio keeps your creative choices together, while a public catalogue lets you discover other creators’ trailers.",
        "status": "Studio & private AI assistant",
        "linkLabel": "Request a demo",
        "secondary": "",
        "connection": {
          "label": "Private AISmad assistant · installed",
          "text": "Its private LLM is trained on CineGeny and cinema, using the same AISmad infrastructure to guide you in the Studio.",
          "target": "#project-aismad"
        }
      },
      "aismad": {
        "category": "Private, tailored LLM",
        "tagline": "Your own, purpose-trained AI.",
        "description": "AISmad is a custom AI model (LLM), trained for your needs and hosted on a private server. It reads your documents and data in a secure, closed environment to answer questions, find information and support your work. Projects keep documents, conversations and context organised.",
        "status": "Sign-in required · local demonstration shown",
        "linkLabel": "Explore AISmad",
        "secondary": "Atelier is the name of its document-workspace interface.",
        "connection": {
          "label": "Installed in CineGeny",
          "text": "The same private AISmad infrastructure powers CineGeny’s installed cinema assistant.",
          "target": "#project-cinegeny"
        },
        "capabilities": [
          "Your data",
          "Private server",
          "Tailored AI"
        ]
      },
      "regis": {
        "category": "Funding search",
        "tagline": "From finding support to preparing your application.",
        "description": "DIGITUP helps you find funding and financial support across ten countries. Search by keyword, filter grants, benefits, loans and investment options, then check the original provider’s conditions. The search is free, with no commission on support received.",
        "status": "Free public search · ten countries",
        "linkLabel": "Explore DIGITUP",
        "secondary": "Original providers confirm eligibility and current conditions."
      },
      "apptiv": {
        "category": "Job-search assistant",
        "tagline": "Advice, search and follow-up for your job hunt.",
        "description": "APPTIV helps you prepare your CV, set your criteria and search for opportunities. Matching listings and information to check remain separate. Applications, contacts, follow-ups and interviews stay in one workspace, with every send under your control.",
        "status": "Free registration · Sign-in required",
        "linkLabel": "Explore APPTIV",
        "secondary": ""
      },
      "mmax": {
        "category": "MMA discovery & local gyms",
        "tagline": "Follow the sport. Find somewhere to train.",
        "description": "MMAX helps you follow MMA and find a place to train. Explore fighters, records, statistics and events, then discover gyms on a map or in a list. Credited portraits enrich profiles where available; an account lets you follow fighters and save posts.",
        "status": "Public web app · Account for personal features",
        "linkLabel": "Explore MMAX",
        "secondary": ""
      },
      "trapeze": {
        "category": "Bespoke browser game",
        "tagline": "A bespoke game, made to order.",
        "description": "Trapeze Stars is a bespoke game created on request. Its characters, worlds, aerial tricks and keyboard or touch controls were shaped around the brief. The same approach can produce many kinds of custom mini-games for a brand, an event, training or simply an idea you want to bring to life.",
        "status": "Play in your browser · Keyboard & touch",
        "linkLabel": "Play Trapeze Stars",
        "secondary": ""
      },
      "kodkod": {
        "category": "Driving theory · learning game",
        "tagline": "Learn the rules of the road through play.",
        "description": "Kodkod is a game for learning the rules of the road and practising driving-theory questions. Short sessions, explanations and spaced revision help you revisit mistakes. A personal portrait, rewards and cars to unlock make progress tangible. Question banks state their country, language and coverage.",
        "secondary": "Each question bank states its country, sources and coverage limits.",
        "status": "Public web app",
        "linkLabel": "Play Kodkod",
        "displayCaptions": [
          "French home · V13"
        ]
      },
      "eternal-jew": {
        "category": "Historical game and discovery",
        "tagline": "A hundred battles, centuries to explore.",
        "description": "Explore 100 major battles, from antiquity to the twentieth century. Pick a battle, play and read its historical account, then continue exploring in the museum.",
        "status": "Private preview · Restricted access",
        "linkLabel": "View the game",
        "secondary": "",
        "name": "100 Battles in History"
      },
      "storia": {
        "category": "Interactive stories and creation",
        "tagline": "One story. Your choices.",
        "description": "An illustrated story library where your choices shape what happens next. Explore its worlds, find your favourites and choose your heroes. The studio also lets you personalise characters and stories.",
        "status": "Private preview · Restricted access",
        "linkLabel": "View the game",
        "secondary": ""
      }
    },
    "screenshotsTitle": "Screen captures",
    "enlargeScreenshot": "Enlarge screenshot",
    "screenshotsPending": "Screenshots unavailable",
    "featureKicker": "Featured",
    "featureCreationTitle": "Guided creation",
    "featureCreation": "Multiple-choice questions, assistance and game-like progression guide your video creation.",
    "featureCompetitionTitle": "Competitions in preparation",
    "featureCompetition": "Competitions in preparation: trailers, films, videos and advertisements.",
    "solutionsTitle": "Apps and what they do",
    "solutionsIntro": "",
    "featureAction": "Discover CineGeny",
    "servicesNav": "Services",
    "servicesKicker": "For businesses",
    "servicesTitle": "From discovery to rollout.",
    "servicesIntro": "We start with the people who do the work. We walk through one real case, find what slows them down and agree on what a first release needs to do.",
    "serviceBuildTitle": "Build a tool around your workflow",
    "serviceBuildBody": "I build the first version, connect it to your existing tools and test it with your team. For example, an incoming request can become a draft record that a colleague reviews in one click.",
    "serviceSupportTitle": "Deploy a private language model",
    "serviceSupportBody": "I deploy an open-source large language model (LLM) on your infrastructure and adapt it to your workflows. With retrieval-augmented generation (RAG), it can answer questions using your documents. I optimize inference for faster responses and lower memory use.",
    "serviceTrainingTitle": "Train your teams",
    "serviceTrainingBody": "I train your team on its own cases. After launch, we use their feedback to refine the tool and decide what to build next.",
    "servicesAction": "Let’s talk",
    "enlargeImage": "Enlarge image",
    "editorialImagesTitle": "Illustrative photos",
    "headerRole": "AI product lead",
    "heroPrimary": "Explore the projects",
    "heroSecondary": "Let’s talk",
    "navigation": "Main navigation",
    "home": "Emmanuel Smadja, home",
    "skip": "Skip to apps",
    "credits": "Credits",
    "enlarge": "Enlarge",
    "openImage": "Open original file",
    "enlargeLabel": "Enlarge screenshot",
    "dayAlt": "Sarona and the Tel Aviv skyline in daylight",
    "nightAlt": "The illuminated towers of Tel Aviv at night",
    "imageSource": "Image sources and credits",
    "heroTitleLine1": "Custom AI",
    "heroTitleLine2": "for your team.",
    "documentsLabel": "Documents",
    "questionLabel": "Question",
    "sourcesLabel": "Answer and sources",
    "compareLabel": "Compare opportunities",
    "chooseLabel": "Choose your CV",
    "trackLabel": "Track applications",
    "workTitle": "Apps and what they do.",
    "workIntro": "A selection of projects to explore and examine.",
    "workKicker": "Selected projects",
    "viewProject": "Explore the project",
    "inspectProjects": "Project captures and details",
    "backToProject": "Back to the project",
    "libraryHint": "Original captures of every application are available here.",
    "projectContact": "Discuss this project",
    "projectDetails": "Project details",
    "heroMediaLabel": "CineGeny · video creation",
    "previewError": "The preview remains available in the project details.",
    "openDetails": "Open details",
    "original": "Original",
    "selectedProject": "Selected project",
    "heroContext": "Applications - Tailored solutions - Games",
    "visitSite": "Visit website",
    "newTabHint": "opens in a new tab"
  },
  "he": {
    "lang": "he",
    "dir": "rtl",
    "name": "Emmanuel Smadja",
    "descriptor": "מנהל פרויקטי בינה מלאכותית",
    "projects": "אפליקציות",
    "about": "עליי",
    "contact": "קשר",
    "language": "שפה",
    "heroKicker": "מנהל פרויקטי בינה מלאכותית",
    "heroTitle": "פתרונות AI בהתאמה אישית",
    "heroIntro": "נבחר יחד משימה דחופה אחת. בתוך כמה ימים אוכל לספק לצוות שלכם גרסה ראשונה שתשמש אותו בעבודה היומיומית.",
    "heroAction": "נדבר על הצורך שלכם",
    "projectsKicker": "אפליקציות ומשחקים",
    "projectsTitle": "אפליקציות והשימושים שלהן",
    "projectsIntro": "",
    "aboutKicker": "אודות",
    "aboutTitle": "לחבר רעיונות לביצוע.",
    "aboutLead": "מנהל פרויקטים ומומחה למוצרי AI.",
    "aboutBody": "אני עובד לצד האנשים שישתמשו בתוכנה, מהשיחה הראשונה ועד שהיא נכנסת לשימוש.",
    "portraitAlt": "דיוקן של עמנואל סמדג׳ה",
    "location": "תל אביב · פריז",
    "contactKicker": "יצירת קשר",
    "contactTitle": "מה נבנה יחד בהמשך?",
    "contactIntro": "כלי, הדרכה או שותפות: בואו נדבר על הצורך שלכם.",
    "email": "לשלוח מייל",
    "call": "להתקשר אליי",
    "close": "סגירה",
    "back": "כל הפתרונות",
    "forWho": "למי זה מתאים",
    "example": "דוגמה",
    "availability": "גישה",
    "sourceLabel": "מקור התמונות",
    "newTab": "לשונית חדשה",
    "demoClose": "לסגור את הדוגמה",
    "demoFailure": "התצוגה אינה זמינה.",
    "emailSubject": "אפליקציה, בינה מלאכותית או הדרכה",
    "projectsById": {
      "cinegeny": {
        "category": "יצירת קדימונים מודרכת",
        "tagline": "יצירה קלה, בכל רמת ניסיון.",
        "description": "CineGeny מאפשרת ליצור קדימונים בקלות, בכל רמת ניסיון. מתחילים מרעיון, עוברים בשלבים מודרכים ומתאימים את השוטים, הקריינות, המוזיקה והעריכה. הסטודיו מרכז את הבחירות היצירתיות, והקטלוג הציבורי מאפשר לגלות קדימונים של יוצרים אחרים.",
        "status": "סטודיו ועוזר AI פרטי",
        "linkLabel": "בקשת הדגמה",
        "secondary": "",
        "connection": {
          "label": "עוזר AISmad פרטי ומותקן",
          "text": "מודל השפה הפרטי מאומן על CineGeny ועל קולנוע בכלל, ופועל על אותה תשתית AISmad כדי להדריך אתכם בסטודיו.",
          "target": "#project-aismad"
        }
      },
      "aismad": {
        "category": "מודל שפה פרטי ומותאם",
        "tagline": "מודל AI, מותאם לכם.",
        "description": "AISmad הוא מודל שפה המותאם ומאומן לצרכים שלכם, על שרת פרטי. הוא קורא מסמכים ונתונים בסביבה מאובטחת וסגורה כדי לענות על שאלות, לאתר מידע ולסייע בעבודה. הקבצים, השיחות וההקשר נשארים מאורגנים לפי פרויקט.",
        "status": "נדרשת התחברות · מוצגת הדגמה מקומית",
        "linkLabel": "להכיר את AISmad",
        "secondary": "Atelier הוא שם ממשק העבודה עם המסמכים.",
        "connection": {
          "label": "מותקן ב־CineGeny",
          "text": "אותה תשתית AISmad פרטית מפעילה את העוזר הקולנועי המותקן ב־CineGeny.",
          "target": "#project-cinegeny"
        },
        "capabilities": [
          "הנתונים שלכם",
          "שרת פרטי",
          "AI מותאם"
        ]
      },
      "regis": {
        "category": "חיפוש מימון וסיוע",
        "tagline": "לחבר בין מציאת סיוע להכנת הבקשה.",
        "description": "DIGITUP עוזרת למצוא מימון וסיוע בעשר מדינות. מחפשים לפי מילות מפתח, מסננים מענקים, קצבאות, הלוואות ואפשרויות השקעה, ובודקים את התנאים אצל הגוף המקורי. החיפוש חינמי, ללא עמלה על הסיוע שמתקבל.",
        "status": "חיפוש ציבורי בחינם · עשר מדינות",
        "linkLabel": "להכיר את DIGITUP",
        "secondary": "הגופים המקוריים מאשרים את הזכאות והתנאים העדכניים."
      },
      "apptiv": {
        "category": "עוזרת לחיפוש עבודה",
        "tagline": "ייעוץ, חיפוש ומעקב תעסוקתי.",
        "description": "APPTIV מסייע להכין קורות חיים, להגדיר קריטריונים ולחפש הזדמנויות. משרות מתאימות ומידע שדורש בדיקה מוצגים בנפרד. מועמדויות, אנשי קשר, מעקבים וראיונות נשמרים במקום אחד, וכל שליחה בשליטתכם.",
        "status": "הרשמה בחינם · נדרשת התחברות",
        "linkLabel": "להכיר את APPTIV",
        "secondary": ""
      },
      "mmax": {
        "category": "גילוי MMA ומועדונים",
        "tagline": "לעקוב אחרי הספורט ולמצוא מקום להתאמן.",
        "description": "MMAX עוזרת לעקוב אחרי MMA ולמצוא מקום להתאמן. מחפשים לוחמים, מאזנים, נתונים, אירועים ותוצאות, ומגלים מועדונים במפה או ברשימה. הפרופילים כוללים תמונות עם קרדיט כשישנן; חשבון אישי מאפשר לעקוב ולשמור פרסומים.",
        "status": "אפליקציית רשת ציבורית · חשבון לפעולות אישיות",
        "linkLabel": "לגלות את MMAX",
        "secondary": ""
      },
      "trapeze": {
        "category": "משחק בהתאמה אישית",
        "tagline": "משחק מותאם אישית, לפי בקשה.",
        "description": "Trapeze Stars הוא משחק מותאם אישית שנוצר לפי בקשה. הדמויות, העולמות, התרגילים והשליטה במקלדת או במגע נבנו סביב הפרויקט. באותה דרך אפשר ליצור מגוון משחקונים מותאמים אישית למותגים, לאירועים, להדרכה או לרעיונות נוספים.",
        "status": "משחק בדפדפן · מקלדת ומגע",
        "linkLabel": "לשחק ב־Trapeze Stars",
        "secondary": ""
      },
      "kodkod": {
        "category": "תיאוריה לנהיגה · משחק לימודי",
        "tagline": "ללמוד את חוקי התנועה דרך משחק.",
        "description": "Kodkod הוא משחק ללימוד חוקי התנועה ולתרגול תיאוריה לנהיגה. סבבים קצרים, הסברים וחזרות מרווחות עוזרים לחזור לטעויות. תמונה אישית, תגמולים ומכוניות שאפשר לפתוח מעודדים התקדמות. כל מאגר מציין מדינה, שפה ומגבלות כיסוי.",
        "secondary": "כל מאגר מציין את המדינה, המקורות ומגבלות הכיסוי שלו.",
        "status": "אפליקציית רשת ציבורית",
        "linkLabel": "לשחק ב־Kodkod",
        "displayCaptions": [
          "מסך הבית בצרפתית · V13"
        ]
      },
      "eternal-jew": {
        "category": "משחק וגילוי היסטורי",
        "tagline": "מאה קרבות, מאות שנים לגלות.",
        "description": "גלו מאה קרבות גדולים, מהעת העתיקה ועד המאה העשרים. בחרו קרב, שחקו וקראו את הסיפור ההיסטורי שלו. המוזיאון מרחיב את המסע.",
        "status": "תצוגה מקדימה פרטית · גישה מוגבלת",
        "linkLabel": "לגלות את המשחק",
        "secondary": "",
        "name": "100 קרבות בהיסטוריה"
      },
      "storia": {
        "category": "סיפורים אינטראקטיביים ויצירה",
        "tagline": "סיפור אחד. הבחירות שלכם.",
        "description": "ספרייה של סיפורים מאוירים שבה הבחירות שלכם משנות את ההמשך. גלו עולמות, חזרו למועדפים ובחרו גיבורים. הסטודיו מאפשר גם להתאים דמויות וסיפורים.",
        "status": "תצוגה מקדימה פרטית · גישה מוגבלת",
        "linkLabel": "לגלות את המשחק",
        "secondary": ""
      }
    },
    "screenshotsTitle": "צילומי מסך",
    "enlargeScreenshot": "להגדיל את צילום המסך",
    "screenshotsPending": "צילומי מסך אינם זמינים",
    "featureKicker": "במוקד",
    "featureCreationTitle": "יצירה מודרכת",
    "featureCreation": "שאלות בחירה, סיוע והתקדמות משחקית מנחים את יצירת הסרטון.",
    "featureCompetitionTitle": "תחרויות בהכנה",
    "featureCompetition": "תחרויות בהכנה: טריילרים, סרטים, סרטונים ופרסומות.",
    "solutionsTitle": "אפליקציות והשימושים שלהן",
    "solutionsIntro": "",
    "featureAction": "להכיר את CineGeny",
    "servicesNav": "שירותים",
    "servicesKicker": "לעסקים",
    "servicesTitle": "מאפיון הצורך ועד להטמעה.",
    "servicesIntro": "אני מתחיל עם האנשים שעושים את העבודה בפועל. יחד נבחן מקרה אמיתי, נזהה מה מעכב אותם ונחליט מה הגרסה הראשונה צריכה לאפשר להם לעשות.",
    "serviceBuildTitle": "פיתוח כלי שמתאים לתהליך העבודה שלכם",
    "serviceBuildBody": "אני מפתח גרסה ראשונה, מחבר אותה לכלים הקיימים ובודק אותה עם הצוות שלכם. למשל, פנייה שמגיעה במייל יכולה להפוך לטופס ממולא מראש שעמית מאשר בלחיצה.",
    "serviceSupportTitle": "הטמעת מודל שפה פרטי",
    "serviceSupportBody": "אני מתקין בתשתית שלכם מודל שפה גדול (LLM) בקוד פתוח ומתאים אותו לתהליכי העבודה שלכם. המודל יכול לענות על שאלות על סמך מידע שהוא מאחזר מהמסמכים שלכם (RAG). אני מייעל את הרצת המודל כדי לקצר את זמני התגובה ולצמצם את צריכת הזיכרון.",
    "serviceTrainingTitle": "הכשרת צוותים",
    "serviceTrainingBody": "אני מדריך את הצוות בעזרת דוגמאות מהעבודה שלו. לאחר ההשקה, המשוב מהצוות עוזר לשפר את הכלי ולבחור מה לפתח בהמשך.",
    "servicesAction": "בואו נדבר",
    "enlargeImage": "להגדיל את התמונה",
    "editorialImagesTitle": "תמונות להמחשה",
    "headerRole": "מנהל פרויקטי בינה מלאכותית",
    "heroPrimary": "לגלות את הפרויקטים",
    "heroSecondary": "בואו נדבר",
    "navigation": "ניווט ראשי",
    "home": "Emmanuel Smadja, דף הבית",
    "skip": "דילוג לאפליקציות",
    "credits": "קרדיטים",
    "enlarge": "הגדלה",
    "openImage": "פתיחת הקובץ המקורי",
    "enlargeLabel": "הגדלת צילום המסך",
    "dayAlt": "שרונה וקו הרקיע של תל אביב באור יום",
    "nightAlt": "המגדלים המוארים של תל אביב בלילה",
    "imageSource": "מקורות התמונות וקרדיטים",
    "heroTitleLine1": "פתרונות AI",
    "heroTitleLine2": "בהתאמה אישית.",
    "documentsLabel": "מסמכים",
    "questionLabel": "שאלה",
    "sourcesLabel": "תשובה ומקורות",
    "compareLabel": "השוואת משרות",
    "chooseLabel": "בחירת קורות חיים",
    "trackLabel": "מעקב אחר מועמדויות",
    "workTitle": "אפליקציות והשימושים שלהן.",
    "workIntro": "מבחר פרויקטים שאפשר להכיר ולבחון מקרוב.",
    "workKicker": "פרויקטים נבחרים",
    "viewProject": "להכיר את הפרויקט",
    "inspectProjects": "צילומי מסך ופרטי הפרויקטים",
    "backToProject": "חזרה לפרויקט",
    "libraryHint": "צילומי המסך המקוריים של כל אפליקציה זמינים כאן.",
    "projectContact": "לדבר על הפרויקט",
    "projectDetails": "פרטי הפרויקט",
    "heroMediaLabel": "CineGeny · יצירת וידאו",
    "previewError": "אפשר למצוא את התצוגה גם בפרטי הפרויקט.",
    "openDetails": "פתיחת הפרטים",
    "original": "מקור",
    "selectedProject": "הפרויקט הנבחר",
    "heroContext": "אפליקציות - פתרונות בהתאמה אישית - משחקים",
    "visitSite": "לאתר הפרויקט",
    "newTabHint": "נפתח בלשונית חדשה"
  }
});
const localise=(value,lang)=>value&&typeof value==='object'?value[lang]||value.fr||value.en||'':value;
export function getProject(id,language='en'){const lang=Object.hasOwn(COPY,language)?language:'en',entry=PROJECTS.find(p=>p.id===id);if(!entry)return null;return{...entry,...COPY[lang].projectsById[id],href:entry.hrefByLanguage?.[lang]||entry.href,destinationNote:entry.destinationNote?.[lang]??'',screenshots:entry.screenshots.map((s,index)=>({...s,src:s.srcByLanguage?.[lang]||s.src,caption:COPY[lang].projectsById[id].displayCaptions?.[index]||localise(s.caption,lang),alt:COPY[lang].projectsById[id].displayAlts?.[index]||localise(s.alt,lang)}))};}
export const PAGES=Object.freeze(Object.fromEntries(['fr','en','he'].map(lang=>[lang,{copy:COPY[lang],projects:PROJECTS.map(p=>getProject(p.id,lang)),contact:CONTACT}])));
