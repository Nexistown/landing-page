import '@fontsource-variable/manrope/index.css'
import './style.css'

export const metadata = {
  title: 'Nexistown — A inteligência de simplificar.',
  description: 'Conheça a Nexistown, empresa brasileira que une engenharia e design para criar software que simplifica o trabalho.',
}

export default function Layout({children}: {children: React.ReactNode}) {
  return <html lang="pt-BR" data-theme="dark"><body>{children}</body></html>
}
