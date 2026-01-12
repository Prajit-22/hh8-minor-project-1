pipeline {
  agent any

  environment {
    SNYK_TOKEN = credentials('snyk-token')
  }

  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }

    stage('Install Dependencies') {
      steps {
        sh '''
          cd backend
          npm install
          cd ../frontend
          npm install
          npm run build
        '''
      }
    }

    stage('Snyk Scan') {
      steps {
        sh '''
          cd backend
          npx snyk test --severity-threshold=high
        '''
      }
    }

    stage('Build Docker Image') {
      steps {
        sh 'docker build -t my-backend ./backend'
      }
    }

    stage('Trivy Scan') {
      steps {
        sh '''
          trivy image --exit-code 1 --severity HIGH,CRITICAL my-backend
        '''
      }
    }

    stage('Start Docker Containers') {
      steps {
        sh 'docker-compose up -d'
      }
    }
  }
}
