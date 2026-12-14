.DEFAULT_GOAL := help

PNPM := pnpm
COMPOSE_DEV := docker compose -f docker-compose.dev.yml
COMPOSE_PROD := docker compose -f docker-compose.prod.yml

.PHONY: help install dev build start validate typecheck lint format format-check test \
	hooks docker-dev docker-dev-down docker-dev-logs docker-prod docker-prod-down docker-prod-logs clean

help: ## Show available commands
	@awk 'BEGIN {FS = ":.*##"; printf "\nUsage:\n  make \033[36m<target>\033[0m\n\nTargets:\n"} /^[a-zA-Z0-9_-]+:.*?##/ { printf "  \033[36m%-18s\033[0m %s\n", $$1, $$2 }' $(MAKEFILE_LIST)

install: ## Install dependencies with frozen lockfile
	$(PNPM) install --frozen-lockfile

dev: ## Start local Next.js development server
	$(PNPM) dev

build: ## Build Next.js production bundle
	$(PNPM) build

start: ## Start local Next.js production server
	$(PNPM) start

typecheck: ## Run strict TypeScript typecheck
	$(PNPM) typecheck

lint: ## Run ESLint
	$(PNPM) lint

format: ## Format codebase with Prettier
	$(PNPM) format

format-check: ## Check Prettier formatting without modifying files
	$(PNPM) format:check

test: ## Run Vitest unit tests
	$(PNPM) test

validate: typecheck lint format-check test ## Run full pre-merge quality gates

hooks: ## Activate repository Git hooks (.githooks)
	git config core.hooksPath .githooks
	chmod +x .githooks/pre-commit .githooks/commit-msg
	@echo "✓ Git hooks activated (.githooks)"

docker-dev: ## Build and start development container
	$(COMPOSE_DEV) up --build -d

docker-dev-down: ## Stop development container
	$(COMPOSE_DEV) down

docker-dev-logs: ## Tail development container logs
	$(COMPOSE_DEV) logs -f web

docker-prod: ## Build and start production container
	$(COMPOSE_PROD) up --build -d

docker-prod-down: ## Stop production container
	$(COMPOSE_PROD) down

docker-prod-logs: ## Tail production container logs
	$(COMPOSE_PROD) logs -f web

clean: ## Remove build artifacts and caches
	rm -rf .next out coverage
