dev:
	docker compose -f docker-compose.dev.yml up --build

prod:
	docker compose -f docker-compose.yml up --build -d

stop:
	docker compose -f docker-compose.yml down
	docker compose -f docker-compose.dev.yml down
	docker compose -f docker-compose.test.yml down
test:
	docker compose -f docker-compose.test.yml up --build --abort-on-container-exit
	docker compose -f docker-compose.test.yml down
