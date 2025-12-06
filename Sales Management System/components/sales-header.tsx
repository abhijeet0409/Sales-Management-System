interface SalesHeaderProps {
  title: string
  description: string
}

export default function SalesHeader({ title, description }: SalesHeaderProps) {
  return (
    <div className="mb-8">
      <h1 className="mb-2 text-4xl font-bold text-gradient bg-gradient-to-r from-orange-600 to-rose-600 bg-clip-text text-transparent">
        {title}
      </h1>
      <p className="text-lg text-gray-700">{description}</p>
    </div>
  )
}
