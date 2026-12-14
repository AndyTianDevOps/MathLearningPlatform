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
