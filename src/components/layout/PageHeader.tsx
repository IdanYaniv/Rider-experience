// Page header: title + city context
// Via DS component: will use Typography/Heading once DS is installed
export function PageHeader() {
  return (
    <header className="pt-2xl pb-lg px-2xl">
      <h1 className="text-2xl font-semibold text-text-primary leading-tight">
        Rider experience dashboard{' '}
        <span className="text-text-secondary font-normal">— Suffolk (City 778)</span>
      </h1>
    </header>
  )
}
