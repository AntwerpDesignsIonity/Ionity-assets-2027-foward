# Security Policy

## Supported versions

| Version | Supported |
| ------- | --------- |
| 1.x     | ✅        |

## Reporting a vulnerability

Please **do not** open a public issue for security problems.

Email **info@ionity.today** with subject `[SECURITY] iCC` (or use GitHub private
vulnerability reporting on this repository). Include reproduction steps and the
hardware/OS involved. You will receive an acknowledgement within 72 hours.

## Scope notes

- `icc.exe` talks to a **local** OpenRGB SDK server (default `127.0.0.1:6742`).
  Exposing an OpenRGB server on a public interface is outside iCC's control — don't.
- Fan telemetry uses LibreHardwareMonitor, which loads a signed kernel driver when
  elevated; iCC itself never ships or installs drivers.
- Lumina's Claude planner sends only your scene prompt to the Anthropic API, and only
  when `ANTHROPIC_API_KEY` is set. Keys are read from the environment and never stored.

— Ionity Global (Pty) Ltd · Policy 986 AED
