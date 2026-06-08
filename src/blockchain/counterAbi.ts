export const counterAbi = [
  {
    type: 'function',
    name: 'count',
    stateMutability: 'view',
    inputs: [],
    outputs: [{ name: '', type: 'uint256' }]
  },
  {
    type: 'function',
    name: 'increment',
    stateMutability: 'nonpayable',
    inputs: [],
    outputs: []
  },
  {
    type: 'event',
    name: 'CounterIncremented',
    inputs: [
      { name: 'sender', type: 'address', indexed: true },
      { name: 'newValue', type: 'uint256', indexed: false }
    ]
  }
] as const;
