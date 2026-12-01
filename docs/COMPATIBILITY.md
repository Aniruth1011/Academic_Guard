# Compatibility matrix

| Platform | Supported layer | Strength / limitation |
|---|---|---|
| Chrome, Edge, Brave | MV3 extension | Strong browser URL enforcement; distribute with managed policy for tamper resistance |
| Firefox | MV3-compatible extension | Test rule/API differences before release; browser-only |
| Safari macOS | WebExtension conversion | Requires Xcode signing/conversion; browser-only |
| Windows/macOS/Linux | Managed browsers | Use enterprise browser policies plus extension |
| Android | Browser extension unavailable in most native browsers | Use managed Android profile/Digital Wellbeing; companion browser can enforce API policy |
| iPhone/iPad | Safari content blocker + Screen Time/Family Controls | Apple entitlement, Family Sharing/authorization, and App Store review required |

No extension can enforce native Instagram/YouTube apps or browsers where it is not installed.
