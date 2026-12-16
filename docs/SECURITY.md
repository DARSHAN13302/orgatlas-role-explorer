# Security policy

## Supported scope

Security reports should concern the OrgAtlas Role Explorer source in this repository or its deployed application.

## Reporting

Please report suspected vulnerabilities privately through GitHub's repository security advisory feature where it is enabled. Include the affected path, impact, reproduction steps, and any safe proof-of-concept details. Do not publish secrets, personal data, or exploit payloads in a public issue.

## Security controls

The application is intentionally read-only. It serves a static role dataset and a minimal health endpoint. It has no authentication system, database, user-upload feature, or runtime package dependency in this snapshot.

The project uses restrictive browser security headers and safe text-only DOM rendering for API data. CI runs application tests, a secret-pattern scan, and npm's dependency audit. These controls reduce risk but do not guarantee the absence of vulnerabilities.

## Secret handling

Never commit `.env` files, API tokens, private keys, database exports, user records, or deployment credentials. Store future deployment secrets in the relevant hosting platform's encrypted environment-variable settings. Rotate any secret accidentally exposed in a repository or build log.
