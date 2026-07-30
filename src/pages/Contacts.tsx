import { Badge, Card, PageHeader, Table } from '../components/ui'
import { contacts } from '../data/mockData'
import { formatCurrency } from '../lib/format'

const tierTone = { Bronze: 'neutral', Silver: 'info', Gold: 'warning', Platinum: 'success' } as const

export function Contacts() {
  return (
    <>
      <PageHeader
        title="Contacts"
        subtitle="Customer records shared across every campaign and channel."
        action={
          <button
            type="button"
            className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
          >
            Add contact
          </button>
        }
      />

      <div className="grid gap-4 lg:grid-cols-3">
        {contacts.slice(0, 3).map((contact) => (
          <Card key={contact.id}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-base font-semibold text-slate-900">{contact.name}</p>
                <p className="text-sm text-slate-500">{contact.company}</p>
              </div>
              <Badge tone={tierTone[contact.tier]}>{contact.tier}</Badge>
            </div>
            <dl className="mt-4 space-y-1.5 text-sm">
              <div className="flex justify-between">
                <dt className="text-slate-500">Owner</dt>
                <dd className="text-slate-700">{contact.owner}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Open tickets</dt>
                <dd className="text-slate-700">{contact.openTickets}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Lifetime value</dt>
                <dd className="text-slate-700">{formatCurrency(contact.lifetimeValue)}</dd>
              </div>
            </dl>
          </Card>
        ))}
      </div>

      <Card title="All contacts" className="mt-5">
        <Table headers={['Name', 'Company', 'Email', 'Phone', 'Tier', 'Owner', 'Open', 'LTV']}>
          {contacts.map((contact) => (
            <tr key={contact.id} className="hover:bg-slate-50">
              <td className="whitespace-nowrap px-3 py-3 font-medium text-slate-800">{contact.name}</td>
              <td className="whitespace-nowrap px-3 py-3 text-slate-600">{contact.company}</td>
              <td className="whitespace-nowrap px-3 py-3 text-slate-500">{contact.email}</td>
              <td className="whitespace-nowrap px-3 py-3 text-slate-500">{contact.phone}</td>
              <td className="px-3 py-3">
                <Badge tone={tierTone[contact.tier]}>{contact.tier}</Badge>
              </td>
              <td className="whitespace-nowrap px-3 py-3 text-slate-500">{contact.owner}</td>
              <td className="px-3 py-3 text-slate-600">{contact.openTickets}</td>
              <td className="whitespace-nowrap px-3 py-3 text-slate-700">{formatCurrency(contact.lifetimeValue)}</td>
            </tr>
          ))}
        </Table>
      </Card>
    </>
  )
}
