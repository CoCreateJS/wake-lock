# [2.0.0](https://github.com/CoCreateJS/wake-lock/compare/v1.0.0...v2.0.0) (2026-12-04)


* feat!: use camelCase identity fields ([32528df](https://github.com/CoCreateJS/wake-lock/commit/32528df417c25b132dcefc62e90d079c2d834ff8))


### Bug Fixes

* upgrade CoCreate dependencies to v2 ([e7bd8b8](https://github.com/CoCreateJS/wake-lock/commit/e7bd8b862772a66b6b240a8ba2f7619f9664d0ef))


### BREAKING CHANGES

* Replace organization_id and user_id contracts with organizationId and userId.

# 1.0.0 (2026-11-02)


### chore

* record package identity migration as breaking ([8764a8a](https://github.com/CoCreateJS/wake-lock/commit/8764a8a31cb31dbf98c104c29ee860bf6dba7022))


### Features

* add declarative wake lock support ([dab31c0](https://github.com/CoCreateJS/wake-lock/commit/dab31c03c6d02b73238cd7a228c858181185315d))


### BREAKING CHANGES

* Consumers must install @cocreate/wake-lock and use the CoCreateJS repository identity; previous package and repository identities are no longer supported.
