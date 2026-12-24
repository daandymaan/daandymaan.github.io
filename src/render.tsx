import { renderToString } from 'react-dom/server'
import { App } from './App.tsx'
import type { PageData } from './types.ts'

export const render = (data: PageData) => renderToString(<App data={data} />)
