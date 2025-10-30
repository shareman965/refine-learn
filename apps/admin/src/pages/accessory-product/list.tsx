import { limitFit } from '@cloudinary/url-gen/actions/resize'
import {
  DateField,
  DeleteButton,
  EditButton,
  FilterDropdown,
  getDefaultSortOrder,
  List,
  useTable,
} from '@refinedev/antd'
import { getDefaultFilter, type IResourceComponentsProps, useNavigation } from '@refinedev/core'
import type { IAccessoryProduct } from '@valyuu/api/entities'
import { Space, Table } from 'antd'
import { Input } from 'antx'
import type { FC } from 'react'

import { PublishStatus } from '~/components'
import { cloudinary, filterSearchIcon, handleTableRowClick } from '~/utils'

export const AccessoryProductList: FC<IResourceComponentsProps> = () => {
  const { tableProps, sorters, filters } = useTable<IAccessoryProduct>({
    syncWithLocation: true,
    meta: {
      fields: ['id', 'name__en', 'internalName', 'sortOrder', 'createdAt', 'publishedAt'],
      join: [
        {
          field: 'heroImage',
          select: ['publicId'],
        },
      ],
    },
    sorters: {
      initial: [
        {
          field: 'createdAt',
          order: 'desc',
        },
      ],
    },
    filters: {
      initial: [
        {
          field: 'internalName',
          operator: 'contains',
          value: '',
        },
        {
          field: 'name__en',
          operator: 'contains',
          value: '',
        },
      ],
    },
    pagination: {
      mode: 'server',
      pageSize: 20,
    },
  })

  const { editUrl, push } = useNavigation()

  return (
    <List>
      <Table
        {...tableProps}
        rowKey="id"
        pagination={{
          ...tableProps.pagination,
          showSizeChanger: true,
          showTotal: (total) => `Total ${total} items`,
        }}
        onRow={({ id }) => handleTableRowClick(() => push(editUrl('admin/accessory-products', id!)))}
      >
        <Table.Column
          dataIndex="id"
          title="ID"
          className="max-w-10 cursor-pointer"
          render={(value) => <span title={value}>{value}</span>}
          width="5rem"
          ellipsis={true}
        />
        <Table.Column
          dataIndex="heroImage"
          title="Image"
          className="cursor-pointer"
          align="center"
          render={(value) => (
            <img
              src={cloudinary.image(value.publicId).resize(limitFit(30, 30)).toURL()}
              className="h-auto max-h-[30px] max-w-[30px]"
              alt=""
            />
          )}
          width="7rem"
        />
        <Table.Column
          dataIndex="internalName"
          title="Internal name"
          className="cursor-pointer"
          defaultFilteredValue={getDefaultFilter('internalName', filters, 'contains')}
          filterDropdown={(props) => (
            <FilterDropdown {...props}>
              <Input style={{ minWidth: 200 }} placeholder="Internal name" />
            </FilterDropdown>
          )}
          filterIcon={filterSearchIcon}
        />
        <Table.Column
          dataIndex="name__en"
          title="Name (English)"
          className="cursor-pointer"
          defaultFilteredValue={getDefaultFilter('name__en', filters, 'contains')}
          filterDropdown={(props) => (
            <FilterDropdown {...props}>
              <Input style={{ minWidth: 200 }} placeholder="Name (English)" />
            </FilterDropdown>
          )}
          filterIcon={filterSearchIcon}
        />
        <Table.Column
          dataIndex="sortOrder"
          title="Order"
          defaultSortOrder={getDefaultSortOrder('sortOrder', sorters)}
          sorter
          className="cursor-pointer"
          width="5rem"
        />
        <Table.Column
          dataIndex="createdAt"
          title="Created at"
          render={(value) => <DateField value={value} format="DD-MM-YYYY HH:mm" />}
          defaultSortOrder={getDefaultSortOrder('createdAt', sorters)}
          sorter
          className="min-w-36 cursor-pointer"
          width="9rem"
        />
        <Table.Column
          dataIndex="publishedAt"
          title="Status"
          render={(value) => <PublishStatus value={value} />}
          defaultSortOrder={getDefaultSortOrder('publishedAt', sorters)}
          sorter
          className="min-w-36 cursor-pointer"
          width="9rem"
        />
        <Table.Column<IAccessoryProduct>
          title="Actions"
          dataIndex="actions"
          render={(_, record) => (
            <Space>
              <EditButton size="small" recordItemId={record.id} />
              <DeleteButton size="small" recordItemId={record.id} />
            </Space>
          )}
          width="10rem"
          fixed="right"
        />
      </Table>
    </List>
  )
}
