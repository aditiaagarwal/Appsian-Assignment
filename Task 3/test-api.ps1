# Smart Scheduler API Test Script
# Run this script to automatically test the API functionality

Write-Host "🧪 Smart Scheduler API Testing Script" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan

# Test 1: Health Check
Write-Host "`n📡 Testing API Health Check..." -ForegroundColor Yellow
try {
    $healthResponse = Invoke-RestMethod -Uri "http://localhost:3000" -Method GET
    Write-Host "✅ Health Check PASSED" -ForegroundColor Green
    Write-Host "   Message: $($healthResponse.message)" -ForegroundColor Gray
} catch {
    Write-Host "❌ Health Check FAILED" -ForegroundColor Red
    Write-Host "   Error: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host "   Make sure the backend server is running on port 3000" -ForegroundColor Yellow
    exit 1
}

# Test 2: Valid Scheduling Request
Write-Host "`n🎯 Testing Valid Scheduling Request..." -ForegroundColor Yellow
try {
    $requestBody = @{
        tasks = @(
            @{
                title = "Design API"
                estimatedHours = 5
                dueDate = "2025-10-25"
                dependencies = @()
            },
            @{
                title = "Implement Backend"
                estimatedHours = 12
                dueDate = "2025-10-28"
                dependencies = @("Design API")
            },
            @{
                title = "Build Frontend"
                estimatedHours = 10
                dueDate = "2025-10-30"
                dependencies = @("Design API")
            },
            @{
                title = "End-to-End Test"
                estimatedHours = 8
                dueDate = "2025-10-31"
                dependencies = @("Implement Backend", "Build Frontend")
            }
        )
    } | ConvertTo-Json -Depth 3

    $response = Invoke-RestMethod -Uri "http://localhost:3000/api/v1/projects/test-project/schedule" -Method POST -ContentType "application/json" -Body $requestBody
    
    Write-Host "✅ Valid Request PASSED" -ForegroundColor Green
    Write-Host "   Project ID: $($response.projectId)" -ForegroundColor Gray
    Write-Host "   Total Tasks: $($response.totalTasks)" -ForegroundColor Gray
    Write-Host "   Total Hours: $($response.totalEstimatedHours)" -ForegroundColor Gray
    Write-Host "   Recommended Order:" -ForegroundColor Gray
    for ($i = 0; $i -lt $response.recommendedOrder.Count; $i++) {
        Write-Host "     $($i + 1). $($response.recommendedOrder[$i])" -ForegroundColor Gray
    }
} catch {
    Write-Host "❌ Valid Request FAILED" -ForegroundColor Red
    Write-Host "   Error: $($_.Exception.Message)" -ForegroundColor Red
}

# Test 3: Empty Tasks Array (Error Handling)
Write-Host "`n🚫 Testing Error Handling - Empty Tasks..." -ForegroundColor Yellow
try {
    $emptyBody = '{"tasks":[]}'
    Invoke-RestMethod -Uri "http://localhost:3000/api/v1/projects/test-project/schedule" -Method POST -ContentType "application/json" -Body $emptyBody
    Write-Host "❌ Empty Tasks Test FAILED (Should have thrown error)" -ForegroundColor Red
} catch {
    Write-Host "✅ Empty Tasks Error Handling PASSED" -ForegroundColor Green
    Write-Host "   Expected Error: $($_.Exception.Message)" -ForegroundColor Gray
}

# Test 4: Invalid Task Data (Error Handling)
Write-Host "`n🚫 Testing Error Handling - Invalid Task Data..." -ForegroundColor Yellow
try {
    $invalidBody = '{"tasks":[{"title":"","estimatedHours":-1,"dueDate":"invalid","dependencies":[]}]}'
    Invoke-RestMethod -Uri "http://localhost:3000/api/v1/projects/test-project/schedule" -Method POST -ContentType "application/json" -Body $invalidBody
    Write-Host "❌ Invalid Data Test FAILED (Should have thrown error)" -ForegroundColor Red
} catch {
    Write-Host "✅ Invalid Data Error Handling PASSED" -ForegroundColor Green
    Write-Host "   Expected Error: $($_.Exception.Message)" -ForegroundColor Gray
}

# Test 5: Complex Dependencies
Write-Host "`n🔄 Testing Complex Dependencies..." -ForegroundColor Yellow
try {
    $complexBody = @{
        tasks = @(
            @{
                title = "Setup"
                estimatedHours = 1
                dueDate = "2025-10-20"
                dependencies = @()
            },
            @{
                title = "Design"
                estimatedHours = 3
                dueDate = "2025-10-22"
                dependencies = @("Setup")
            },
            @{
                title = "Backend"
                estimatedHours = 5
                dueDate = "2025-10-25"
                dependencies = @("Design")
            },
            @{
                title = "Frontend"
                estimatedHours = 4
                dueDate = "2025-10-25"
                dependencies = @("Design")
            },
            @{
                title = "Testing"
                estimatedHours = 2
                dueDate = "2025-10-28"
                dependencies = @("Backend", "Frontend")
            }
        )
    } | ConvertTo-Json -Depth 3

    $complexResponse = Invoke-RestMethod -Uri "http://localhost:3000/api/v1/projects/complex-project/schedule" -Method POST -ContentType "application/json" -Body $complexBody
    
    Write-Host "✅ Complex Dependencies PASSED" -ForegroundColor Green
    Write-Host "   Recommended Order:" -ForegroundColor Gray
    for ($i = 0; $i -lt $complexResponse.recommendedOrder.Count; $i++) {
        Write-Host "     $($i + 1). $($complexResponse.recommendedOrder[$i])" -ForegroundColor Gray
    }
} catch {
    Write-Host "❌ Complex Dependencies FAILED" -ForegroundColor Red
    Write-Host "   Error: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host "`n🎉 API Testing Complete!" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "If all tests passed, your API is working correctly!" -ForegroundColor Green
Write-Host "`nNext steps:" -ForegroundColor Yellow
Write-Host "1. Open http://localhost:3001 in your browser" -ForegroundColor White
Write-Host "2. Test the frontend interface" -ForegroundColor White
Write-Host "3. Try adding/removing tasks" -ForegroundColor White
Write-Host "4. Test the scheduling functionality" -ForegroundColor White
