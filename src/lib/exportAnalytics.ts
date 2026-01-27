import { QueryAnalytics, TrendingQuery, SearchQuery } from './searchAnalytics'

export type ExportFormat = 'csv' | 'json'

export interface AnalyticsExportData {
  exportDate: string
  exportTimestamp: number
  stats: {
    totalSearches: number
    todaySearches: number
    weekSearches: number
    uniqueQueries: number
    overallCTR: number
    zeroResultRate: number
    avgResultsPerQuery: number
  }
  popularQueries: QueryAnalytics[]
  trendingQueries: TrendingQuery[]
  zeroResultQueries: QueryAnalytics[]
  rawQueries?: SearchQuery[]
}

export class AnalyticsExporter {
  private static formatDate(timestamp: number): string {
    return new Date(timestamp).toISOString()
  }

  private static downloadFile(content: string, filename: string, mimeType: string): void {
    const blob = new Blob([content], { type: mimeType })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  static exportToJSON(data: AnalyticsExportData, includeRawData: boolean = false): void {
    const exportData = { ...data }
    if (!includeRawData) {
      delete exportData.rawQueries
    }

    const jsonString = JSON.stringify(exportData, null, 2)
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5)
    const filename = `search-analytics-${timestamp}.json`
    
    this.downloadFile(jsonString, filename, 'application/json')
  }

  static exportToCSV(data: AnalyticsExportData, dataType: 'popular' | 'trending' | 'zero-results' | 'all'): void {
    let csvContent = ''
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5)
    let filename = ''

    switch (dataType) {
      case 'popular':
        csvContent = this.generatePopularQueriesCSV(data.popularQueries)
        filename = `popular-queries-${timestamp}.csv`
        break
      case 'trending':
        csvContent = this.generateTrendingQueriesCSV(data.trendingQueries)
        filename = `trending-queries-${timestamp}.csv`
        break
      case 'zero-results':
        csvContent = this.generateZeroResultQueriesCSV(data.zeroResultQueries)
        filename = `zero-result-queries-${timestamp}.csv`
        break
      case 'all':
        csvContent = this.generateFullReportCSV(data)
        filename = `full-analytics-report-${timestamp}.csv`
        break
    }

    this.downloadFile(csvContent, filename, 'text/csv')
  }

  private static escapeCSV(value: string | number | boolean): string {
    const stringValue = String(value)
    if (stringValue.includes(',') || stringValue.includes('"') || stringValue.includes('\n')) {
      return `"${stringValue.replace(/"/g, '""')}"`
    }
    return stringValue
  }

  private static generatePopularQueriesCSV(queries: QueryAnalytics[]): string {
    const headers = [
      'Query',
      'Search Count',
      'Avg Results',
      'Click-Through Rate (%)',
      'Avg Click Position',
      'Avg Time to Click (ms)',
      'Last Searched',
      'Is Trending'
    ]

    const rows = queries.map(q => [
      this.escapeCSV(q.query),
      q.count,
      q.avgResultCount.toFixed(2),
      (q.clickThroughRate * 100).toFixed(2),
      q.avgClickPosition.toFixed(2),
      q.avgTimeToClick.toFixed(0),
      this.formatDate(q.lastSearched),
      q.trending ? 'Yes' : 'No'
    ])

    return [headers.join(','), ...rows.map(row => row.join(','))].join('\n')
  }

  private static generateTrendingQueriesCSV(queries: TrendingQuery[]): string {
    const headers = [
      'Query',
      'Recent Search Count',
      'Growth (%)',
      'Category'
    ]

    const rows = queries.map(q => [
      this.escapeCSV(q.query),
      q.count,
      q.growth.toFixed(2),
      this.escapeCSV(q.category || 'N/A')
    ])

    return [headers.join(','), ...rows.map(row => row.join(','))].join('\n')
  }

  private static generateZeroResultQueriesCSV(queries: QueryAnalytics[]): string {
    const headers = [
      'Query',
      'Failed Search Count',
      'Last Searched'
    ]

    const rows = queries.map(q => [
      this.escapeCSV(q.query),
      q.count,
      this.formatDate(q.lastSearched)
    ])

    return [headers.join(','), ...rows.map(row => row.join(','))].join('\n')
  }

  private static generateFullReportCSV(data: AnalyticsExportData): string {
    const sections: string[] = []

    sections.push('SEARCH ANALYTICS REPORT')
    sections.push(`Generated: ${data.exportDate}`)
    sections.push('')

    sections.push('=== OVERVIEW STATISTICS ===')
    sections.push(`Total Searches,${data.stats.totalSearches}`)
    sections.push(`Searches Today,${data.stats.todaySearches}`)
    sections.push(`Searches This Week,${data.stats.weekSearches}`)
    sections.push(`Unique Queries,${data.stats.uniqueQueries}`)
    sections.push(`Overall Click-Through Rate,${(data.stats.overallCTR * 100).toFixed(2)}%`)
    sections.push(`Zero Result Rate,${(data.stats.zeroResultRate * 100).toFixed(2)}%`)
    sections.push(`Avg Results Per Query,${data.stats.avgResultsPerQuery.toFixed(2)}`)
    sections.push('')

    sections.push('=== POPULAR QUERIES ===')
    sections.push(this.generatePopularQueriesCSV(data.popularQueries))
    sections.push('')

    sections.push('=== TRENDING QUERIES ===')
    sections.push(this.generateTrendingQueriesCSV(data.trendingQueries))
    sections.push('')

    sections.push('=== ZERO RESULT QUERIES ===')
    sections.push(this.generateZeroResultQueriesCSV(data.zeroResultQueries))

    return sections.join('\n')
  }

  static exportRawQueries(queries: SearchQuery[]): void {
    const headers = [
      'Query ID',
      'Query Text',
      'Timestamp',
      'Result Count',
      'Clicked Result ID',
      'Click Position',
      'Time to Click (ms)',
      'Filters'
    ]

    const rows = queries.map(q => [
      this.escapeCSV(q.id),
      this.escapeCSV(q.query),
      this.formatDate(q.timestamp),
      q.resultCount,
      this.escapeCSV(q.clickedResultId || 'N/A'),
      q.clickPosition || 'N/A',
      q.timeToClick || 'N/A',
      this.escapeCSV(q.filters ? JSON.stringify(q.filters) : 'N/A')
    ])

    const csvContent = [headers.join(','), ...rows.map(row => row.join(','))].join('\n')
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5)
    const filename = `raw-search-queries-${timestamp}.csv`
    
    this.downloadFile(csvContent, filename, 'text/csv')
  }
}
