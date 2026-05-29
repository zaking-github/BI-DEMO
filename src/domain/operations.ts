export interface OperationLog {
  id: string;
  action: string;
  operator: string;
  result: '成功' | '失败';
  note: string;
  createdAt: number;
}

export function createOperation(action: string, note: string, result: '成功' | '失败' = '成功'): OperationLog {
  return {
    id: `op-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`,
    action,
    operator: 'DemoUser',
    result,
    note,
    createdAt: Date.now(),
  };
}
