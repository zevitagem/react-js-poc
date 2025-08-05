# React Learning POC Makefile
.PHONY: help install start dev build clean lint test

# Default target
help: ## Show this help message
	@echo "React Learning POC - Available commands:"
	@echo ""
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-20s\033[0m %s\n", $$1, $$2}'

install: ## Install dependencies
	@echo "📦 Installing dependencies..."
	npm install
	@echo "✅ Dependencies installed!"

start: ## Start development server with hot reload
	@echo "🚀 Starting development server..."
	npm run start

dev: ## Alias for start
	@echo "🚀 Starting development server..."
	npm run dev

build: ## Build for production
	@echo "🏗️  Building for production..."
	npm run build
	@echo "✅ Build completed!"

clean: ## Clean dist folder and node_modules
	@echo "🧹 Cleaning..."
	npm run clean
	rm -rf node_modules
	@echo "✅ Cleaned!"

lint: ## Run ESLint
	@echo "🔍 Running linter..."
	npm run lint

setup: install ## Initial setup (install dependencies)
	@echo "🎯 Project setup completed!"
	@echo ""
	@echo "Next steps:"
	@echo "  1. Run 'make start' to start the development server"
	@echo "  2. Open http://localhost:3000 in your browser"
	@echo "  3. Start learning React! 🎉"

# Development workflow
quick-start: ## Quick start (install + start)
	make install
	make start

# Check if everything is working
check: ## Check if the project can build
	@echo "🔧 Checking project health..."
	npm run build
	@echo "✅ Project is healthy!"

# Show project info
info: ## Show project information
	@echo "📋 React Learning POC Information:"
	@echo ""
	@echo "Technologies used:"
	@echo "  - React 18"
	@echo "  - Redux Toolkit"
	@echo "  - Formik + Yup"
	@echo "  - Webpack"
	@echo "  - Babel"
	@echo ""
	@echo "Features:"
	@echo "  - Hot Reload"
	@echo "  - Component Library"
	@echo "  - Form Handling"
	@echo "  - State Management"
	@echo "  - Responsive Design" 