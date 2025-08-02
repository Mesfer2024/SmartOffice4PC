/**
 * System Integrity Test Runner
 * 
 * Purpose: Execute comprehensive testing and generate reports in JSON format
 * Runs unit tests and load tests in parallel as specified
 */

import { executeSystemIntegrityTests, type IntegrityTestReport } from './SystemIntegrityTests';
import { ServiceLoadTester, type LoadTestScenario, type LoadTestReport } from './ServiceLoadTester';
import fs from 'fs';
import path from 'path';

// ============================================================================
// MAIN TEST EXECUTION INTERFACE
// ============================================================================

export interface SystemTestConfiguration {
  unitTests: {
    framework: 'jest';
    coverageThreshold: number;
  };
  loadTests: {
    scenarios: LoadTestScenario[];
    duration: number;
  };
  reporting: {
    format: 'json';
    saveLocation: string;
  };
  execution: {
    downtime: boolean;
    parallelExecution: boolean;
  };
}

export interface CompleteTestReport {
  metadata: {
    testId: string;
    timestamp: string;
    duration: number;
    configuration: SystemTestConfiguration;
    environment: {
      nodeVersion: string;
      platform: string;
      memory: string;
      cpu: string;
    };
  };
  unitTests: IntegrityTestReport;
  loadTests: LoadTestReport;
  summary: {
    overallStatus: 'pass' | 'fail' | 'warning';
    unitTestsPassed: boolean;
    loadTestsPassed: boolean;
    coverageAchieved: boolean;
    systemStable: boolean;
    recommendations: string[];
    criticalIssues: string[];
  };
  compliance: {
    noDowntime: boolean;
    parallelExecution: boolean;
    coverageThreshold: boolean;
    loadTargets: boolean;
  };
}

// ============================================================================
// TEST RUNNER CLASS
// ============================================================================

export class IntegrityTestRunner {
  private configuration: SystemTestConfiguration;
  private startTime: number = 0;
  private testId: string;

  constructor(config: SystemTestConfiguration) {
    this.configuration = config;
    this.testId = `integrity_test_${Date.now()}_${Math.random().toString(36).substr(2, 8)}`;
  }

  /**
   * Execute complete system integrity validation
   */
  async executeCompleteTest(): Promise<CompleteTestReport> {
    console.log('🚀 Starting Complete System Integrity Validation');
    console.log(`📋 Test ID: ${this.testId}`);
    console.log(`⚙️ Configuration:`, this.configuration);
    
    this.startTime = Date.now();

    try {
      // Ensure reports directory exists
      this.ensureReportsDirectory();

      let unitTestResults: IntegrityTestReport;
      let loadTestResults: LoadTestReport;

      if (this.configuration.execution.parallelExecution) {
        console.log('🔄 Executing tests in parallel...');
        
        // Run unit tests and load tests in parallel
        const [unitTests, loadTests] = await Promise.all([
          this.executeUnitTests(),
          this.executeLoadTests()
        ]);
        
        unitTestResults = unitTests;
        loadTestResults = loadTests;
        
      } else {
        console.log('🔄 Executing tests sequentially...');
        
        // Run sequentially if parallel execution is disabled
        unitTestResults = await this.executeUnitTests();
        loadTestResults = await this.executeLoadTests();
      }

      // Generate comprehensive report
      const report = this.generateCompleteReport(unitTestResults, loadTestResults);
      
      // Save report to specified location
      await this.saveReport(report);
      
      // Log summary
      this.logTestSummary(report);
      
      return report;
      
    } catch (error) {
      console.error('❌ System integrity testing failed:', error);
      throw error;
    }
  }

  /**
   * Execute unit tests with coverage requirements
   */
  private async executeUnitTests(): Promise<IntegrityTestReport> {
    console.log('🧪 Executing Unit Tests...');
    console.log(`📊 Coverage Threshold: ${this.configuration.unitTests.coverageThreshold}%`);
    
    try {
      const results = await executeSystemIntegrityTests();
      
      // Validate coverage threshold
      if (results.overallCoverage < this.configuration.unitTests.coverageThreshold) {
        console.warn(`⚠️ Coverage below threshold: ${results.overallCoverage.toFixed(1)}% < ${this.configuration.unitTests.coverageThreshold}%`);
      } else {
        console.log(`✅ Coverage threshold met: ${results.overallCoverage.toFixed(1)}%`);
      }
      
      return results;
      
    } catch (error) {
      console.error('❌ Unit tests failed:', error);
      throw error;
    }
  }

  /**
   * Execute load tests with specified scenarios
   */
  private async executeLoadTests(): Promise<LoadTestReport> {
    console.log('⚡ Executing Load Tests...');
    console.log(`🎯 Scenarios: ${this.configuration.loadTests.scenarios.map(s => `${s.name}(${s.load}%)`).join(', ')}`);
    console.log(`⏱️ Duration: ${this.configuration.loadTests.duration / 1000}s per scenario`);
    
    try {
      const loadTester = new ServiceLoadTester();
      const results = await loadTester.executeLoadTests(this.configuration.loadTests.scenarios);
      
      return results;
      
    } catch (error) {
      console.error('❌ Load tests failed:', error);
      throw error;
    }
  }

  /**
   * Generate comprehensive test report
   */
  private generateCompleteReport(
    unitTestResults: IntegrityTestReport,
    loadTestResults: LoadTestReport
  ): CompleteTestReport {
    const endTime = Date.now();
    const totalDuration = endTime - this.startTime;
    
    // Analyze results
    const unitTestsPassed = unitTestResults.failed === 0;
    const coverageAchieved = unitTestResults.overallCoverage >= this.configuration.unitTests.coverageThreshold;
    const loadTestsPassed = this.analyzeLoadTestResults(loadTestResults);
    const systemStable = this.analyzeSystemStability(loadTestResults);
    
    const overallStatus = this.determineOverallStatus(
      unitTestsPassed,
      loadTestsPassed,
      coverageAchieved,
      systemStable
    );
    
    const recommendations = this.generateRecommendations(
      unitTestResults,
      loadTestResults,
      unitTestsPassed,
      loadTestsPassed,
      coverageAchieved
    );
    
    const criticalIssues = this.identifyCriticalIssues(
      unitTestResults,
      loadTestResults
    );

    return {
      metadata: {
        testId: this.testId,
        timestamp: new Date().toISOString(),
        duration: totalDuration,
        configuration: this.configuration,
        environment: this.getEnvironmentInfo()
      },
      unitTests: unitTestResults,
      loadTests: loadTestResults,
      summary: {
        overallStatus,
        unitTestsPassed,
        loadTestsPassed,
        coverageAchieved,
        systemStable,
        recommendations,
        criticalIssues
      },
      compliance: {
        noDowntime: !this.configuration.execution.downtime,
        parallelExecution: this.configuration.execution.parallelExecution,
        coverageThreshold: coverageAchieved,
        loadTargets: loadTestsPassed
      }
    };
  }

  /**
   * Analyze load test results for pass/fail status
   */
  private analyzeLoadTestResults(loadTestResults: LoadTestReport): boolean {
    // Define acceptable thresholds
    const maxErrorRate = 10; // 10% max error rate
    const minThroughput = 0.5; // 0.5 requests/second minimum
    const maxResponseTime = 10000; // 10 seconds max average response time
    
    return loadTestResults.scenarios.every(scenario => 
      scenario.errorRate <= maxErrorRate &&
      scenario.throughput >= minThroughput &&
      scenario.averageResponseTime <= maxResponseTime
    );
  }

  /**
   * Analyze system stability during tests
   */
  private analyzeSystemStability(loadTestResults: LoadTestReport): boolean {
    const maxMemoryUsage = 90; // 90% max memory usage
    const maxCpuUsage = 85; // 85% max CPU usage
    
    return loadTestResults.systemHealth.peakMemoryUsage <= maxMemoryUsage &&
           loadTestResults.systemHealth.peakCpuUsage <= maxCpuUsage;
  }

  /**
   * Determine overall test status
   */
  private determineOverallStatus(
    unitTestsPassed: boolean,
    loadTestsPassed: boolean,
    coverageAchieved: boolean,
    systemStable: boolean
  ): 'pass' | 'fail' | 'warning' {
    if (!unitTestsPassed || !systemStable) {
      return 'fail';
    }
    
    if (!loadTestsPassed || !coverageAchieved) {
      return 'warning';
    }
    
    return 'pass';
  }

  /**
   * Generate recommendations based on test results
   */
  private generateRecommendations(
    unitTestResults: IntegrityTestReport,
    loadTestResults: LoadTestReport,
    unitTestsPassed: boolean,
    loadTestsPassed: boolean,
    coverageAchieved: boolean
  ): string[] {
    const recommendations: string[] = [];
    
    if (!unitTestsPassed) {
      recommendations.push(`Unit tests failing: ${unitTestResults.failed} test(s) need attention`);
    }
    
    if (!coverageAchieved) {
      const deficit = this.configuration.unitTests.coverageThreshold - unitTestResults.overallCoverage;
      recommendations.push(`Increase test coverage by ${deficit.toFixed(1)}% to meet threshold`);
    }
    
    if (!loadTestsPassed) {
      recommendations.push('Load test performance below acceptable levels - review service optimization');
    }
    
    // Add load test specific recommendations
    recommendations.push(...loadTestResults.recommendations);
    
    // Memory optimization recommendations
    if (loadTestResults.systemHealth.peakMemoryUsage > 70) {
      recommendations.push('Consider implementing memory optimization strategies');
    }
    
    // Performance recommendations
    const slowScenarios = loadTestResults.scenarios.filter(s => s.averageResponseTime > 3000);
    if (slowScenarios.length > 0) {
      recommendations.push(`Optimize response times for: ${slowScenarios.map(s => s.scenario).join(', ')}`);
    }
    
    return recommendations;
  }

  /**
   * Identify critical issues that need immediate attention
   */
  private identifyCriticalIssues(
    unitTestResults: IntegrityTestReport,
    loadTestResults: LoadTestReport
  ): string[] {
    const criticalIssues: string[] = [];
    
    // Critical unit test failures
    const criticalFailures = unitTestResults.results.filter(r => 
      r.status === 'fail' && (r.service === 'errorHandler' || r.service === 'flexible-api-layer')
    );
    
    if (criticalFailures.length > 0) {
      criticalIssues.push('Critical system components failing unit tests');
    }
    
    // Critical load test issues
    const criticalLoadIssues = loadTestResults.scenarios.filter(s => 
      s.errorRate > 20 || s.averageResponseTime > 15000
    );
    
    if (criticalLoadIssues.length > 0) {
      criticalIssues.push(`Critical performance issues in: ${criticalLoadIssues.map(s => s.scenario).join(', ')}`);
    }
    
    // System stability issues
    if (loadTestResults.systemHealth.peakMemoryUsage > 95) {
      criticalIssues.push('Critical memory usage detected - risk of system instability');
    }
    
    if (loadTestResults.systemHealth.systemErrors > 0) {
      criticalIssues.push('System errors detected during load testing');
    }
    
    return criticalIssues;
  }

  /**
   * Get environment information
   */
  private getEnvironmentInfo(): CompleteTestReport['metadata']['environment'] {
    return {
      nodeVersion: process.version || 'unknown',
      platform: process.platform || 'unknown',
      memory: `${Math.round(process.memoryUsage().heapUsed / 1024 / 1024)}MB used`,
      cpu: `${process.arch} architecture`
    };
  }

  /**
   * Ensure reports directory exists
   */
  private ensureReportsDirectory(): void {
    const reportsDir = path.dirname(this.configuration.reporting.saveLocation);
    if (!fs.existsSync(reportsDir)) {
      fs.mkdirSync(reportsDir, { recursive: true });
      console.log(`📁 Created reports directory: ${reportsDir}`);
    }
  }

  /**
   * Save report to specified location
   */
  private async saveReport(report: CompleteTestReport): Promise<void> {
    try {
      const reportPath = this.configuration.reporting.saveLocation;
      const reportJson = JSON.stringify(report, null, 2);
      
      fs.writeFileSync(reportPath, reportJson, 'utf8');
      console.log(`📄 Report saved to: ${reportPath}`);
      
      // Also save a summary report
      const summaryPath = reportPath.replace('.json', '-summary.json');
      const summaryReport = {
        testId: report.metadata.testId,
        timestamp: report.metadata.timestamp,
        duration: report.metadata.duration,
        status: report.summary.overallStatus,
        unitTests: {
          passed: report.unitTests.passed,
          failed: report.unitTests.failed,
          coverage: report.unitTests.overallCoverage
        },
        loadTests: {
          scenarios: report.loadTests.scenarios.length,
          averageErrorRate: report.loadTests.scenarios.reduce((sum, s) => sum + s.errorRate, 0) / report.loadTests.scenarios.length,
          averageThroughput: report.loadTests.scenarios.reduce((sum, s) => sum + s.throughput, 0) / report.loadTests.scenarios.length
        },
        compliance: report.compliance,
        recommendations: report.summary.recommendations,
        criticalIssues: report.summary.criticalIssues
      };
      
      fs.writeFileSync(summaryPath, JSON.stringify(summaryReport, null, 2), 'utf8');
      console.log(`📄 Summary saved to: ${summaryPath}`);
      
    } catch (error) {
      console.error('❌ Failed to save report:', error);
      throw error;
    }
  }

  /**
   * Log test summary to console
   */
  private logTestSummary(report: CompleteTestReport): void {
    console.log('\n' + '='.repeat(80));
    console.log('📋 SYSTEM INTEGRITY TEST SUMMARY');
    console.log('='.repeat(80));
    console.log(`🆔 Test ID: ${report.metadata.testId}`);
    console.log(`⏱️ Duration: ${(report.metadata.duration / 1000).toFixed(1)}s`);
    console.log(`📊 Overall Status: ${this.getStatusEmoji(report.summary.overallStatus)} ${report.summary.overallStatus.toUpperCase()}`);
    
    console.log('\n🧪 UNIT TESTS:');
    console.log(`   ✅ Passed: ${report.unitTests.passed}`);
    console.log(`   ❌ Failed: ${report.unitTests.failed}`);
    console.log(`   📊 Coverage: ${report.unitTests.overallCoverage.toFixed(1)}%`);
    
    console.log('\n⚡ LOAD TESTS:');
    report.loadTests.scenarios.forEach(scenario => {
      console.log(`   ${scenario.scenario}:`);
      console.log(`     - Success Rate: ${(100 - scenario.errorRate).toFixed(1)}%`);
      console.log(`     - Avg Response: ${scenario.averageResponseTime.toFixed(0)}ms`);
      console.log(`     - Throughput: ${scenario.throughput.toFixed(2)} req/s`);
    });
    
    console.log('\n🏥 SYSTEM HEALTH:');
    console.log(`   - Peak Memory: ${report.loadTests.systemHealth.peakMemoryUsage.toFixed(1)}%`);
    console.log(`   - Peak CPU: ${report.loadTests.systemHealth.peakCpuUsage.toFixed(1)}%`);
    
    if (report.summary.recommendations.length > 0) {
      console.log('\n💡 RECOMMENDATIONS:');
      report.summary.recommendations.forEach(rec => {
        console.log(`   - ${rec}`);
      });
    }
    
    if (report.summary.criticalIssues.length > 0) {
      console.log('\n🚨 CRITICAL ISSUES:');
      report.summary.criticalIssues.forEach(issue => {
        console.log(`   - ${issue}`);
      });
    }
    
    console.log('\n' + '='.repeat(80));
  }

  private getStatusEmoji(status: string): string {
    switch (status) {
      case 'pass': return '✅';
      case 'warning': return '⚠️';
      case 'fail': return '❌';
      default: return '❓';
    }
  }
}

// ============================================================================
// MAIN EXECUTION FUNCTION
// ============================================================================

/**
 * Execute complete system integrity validation as specified in the task
 */
export async function executeSystemValidation(): Promise<CompleteTestReport> {
  const configuration: SystemTestConfiguration = {
    unitTests: {
      framework: 'jest',
      coverageThreshold: 80
    },
    loadTests: {
      scenarios: [
        { name: 'audioConversion', load: 100, duration: 300000, concurrent: 10 },
        { name: 'exportText', load: 50, duration: 300000, concurrent: 5 },
        { name: 'historySync', load: 75, duration: 300000, concurrent: 8 }
      ],
      duration: 300000
    },
    reporting: {
      format: 'json',
      saveLocation: 'reports/integration-test-2025-08-02.json'
    },
    execution: {
      downtime: false,
      parallelExecution: true
    }
  };

  const runner = new IntegrityTestRunner(configuration);
  return await runner.executeCompleteTest();
}

export { IntegrityTestRunner, type CompleteTestReport, type SystemTestConfiguration };
