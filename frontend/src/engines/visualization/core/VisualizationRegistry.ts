export type VisualizationRenderer = 'svg' | 'canvas'

export interface VisualizationDefinition {
  type: string
  displayName: string
  supportedRenderer: VisualizationRenderer
}

export class VisualizationRegistry {
  private readonly definitions = new Map<string, VisualizationDefinition>()

  register(definition: VisualizationDefinition): void {
    if (!definition.type.trim()) throw new Error('可视化类型不能为空。')
    this.definitions.set(definition.type, { ...definition })
  }

  get(type: string): VisualizationDefinition | undefined {
    const definition = this.definitions.get(type)
    return definition ? { ...definition } : undefined
  }

  getAll(): VisualizationDefinition[] {
    return Array.from(this.definitions.values(), (definition) => ({
      ...definition,
    }))
  }
}

export const visualizationRegistry = new VisualizationRegistry()
visualizationRegistry.register({
  type: 'fraction',
  displayName: '认识分数',
  supportedRenderer: 'svg',
})
visualizationRegistry.register({
  type: 'circular-meeting',
  displayName: '环形路上的相遇问题',
  supportedRenderer: 'svg',
})
visualizationRegistry.register({
  type: 'two-cities-meeting',
  displayName: '两城之间的相遇问题',
  supportedRenderer: 'svg',
})
visualizationRegistry.register({
  type: 'return-meeting',
  displayName: '到站折返后的相遇问题',
  supportedRenderer: 'svg',
})
visualizationRegistry.register({
  type: 'quiz-scores',
  displayName: '竞赛成绩与错题数',
  supportedRenderer: 'svg',
})
visualizationRegistry.register({
  type: 'ticket-pricing',
  displayName: '植物园门票价格比较',
  supportedRenderer: 'svg',
})
visualizationRegistry.register({
  type: 'missing-parentheses',
  displayName: '漏掉括号的计算',
  supportedRenderer: 'svg',
})
visualizationRegistry.register({
  type: 'angle-sum-puzzle',
  displayName: '锐角里的角度之和',
  supportedRenderer: 'svg',
})
visualizationRegistry.register({
  type: 'rectangle-perimeter',
  displayName: '长方形面积增加与周长',
  supportedRenderer: 'svg',
})
visualizationRegistry.register({
  type: 'mole-holes',
  displayName: '鼹鼠的洞口线路',
  supportedRenderer: 'svg',
})
visualizationRegistry.register({
  type: 'segment-counting',
  displayName: '数一数图形中的线段',
  supportedRenderer: 'svg',
})
visualizationRegistry.register({
  type: 'deduction-grid',
  displayName: '逻辑推理排除表',
  supportedRenderer: 'svg',
})
