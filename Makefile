.PHONY: twi tw install api run-api

TERSE ?= ../terse

twi:
	npm install tailwindcss @tailwindcss/cli

tw:
	bunx @tailwindcss/cli -i ./app.tcss -o ./app.css --watch

install:
	bun add @reuelworks/short@beta

api:
	mkdir -p server/out
	TERSE_LIB=$(abspath $(TERSE))/lib python3 $(abspath $(TERSE))/compiler/tersec.py build server/src/app/svr/app.te -o server/out/access-api --feature sqlite

run-api: api
	ACCESS_DB=$(CURDIR)/server/access.db ACCESS_PORT=8777 ./server/out/access-api