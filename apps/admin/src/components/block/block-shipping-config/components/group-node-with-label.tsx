import { NodeProps } from '@xyflow/react'
import { FC } from 'react'

export const GroupNodeWithLabel: FC<NodeProps> = ({ data }) => {
  return <div className="my-6 w-full text-center font-semibold text-gray-700">{data.label as string}</div>
}
