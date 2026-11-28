import { useState } from 'react'
import Lesson from './Lesson.jsx'
import { CONTENT } from './lessonContent.js'
import Portfolio from './Portfolio.jsx'
import Jsx from './lessons/01-Jsx.jsx'
import Props from './lessons/02-Props.jsx'
import Events from './lessons/03-Events.jsx'
import UseState from './lessons/04-UseState.jsx'
import Lists from './lessons/05-Lists.jsx'
import Forms from './lessons/06-Forms.jsx'
import UseEffect from './lessons/07-UseEffect.jsx'
import UseRef from './lessons/08-UseRef.jsx'
import UseContext from './lessons/09-UseContext.jsx'
import UseReducer from './lessons/10-UseReducer.jsx'
import Memo from './lessons/11-Memo.jsx'
import CustomHooks from './lessons/12-CustomHooks.jsx'

// ?raw is a Vite feature: it imports a file as plain text
import JsxCode from './lessons/01-Jsx.jsx?raw'
import PropsCode from './lessons/02-Props.jsx?raw'
import EventsCode from './lessons/03-Events.jsx?raw'
import UseStateCode from './lessons/04-UseState.jsx?raw'
import ListsCode from './lessons/05-Lists.jsx?raw'
import FormsCode from './lessons/06-Forms.jsx?raw'
import UseEffectCode from './lessons/07-UseEffect.jsx?raw'
import UseRefCode from './lessons/08-UseRef.jsx?raw'
import UseContextCode from './lessons/09-UseContext.jsx?raw'
import UseReducerCode from './lessons/10-UseReducer.jsx?raw'
import MemoCode from './lessons/11-Memo.jsx?raw'
import CustomHooksCode from './lessons/12-CustomHooks.jsx?raw'

const LESSONS = [
  ['JSX', Jsx, 'Write markup inside JavaScript.'],
  ['Components & Props', Props, 'Build once, reuse with different inputs.'],
  ['Events', Events, 'Respond to user actions.'],
  ['useState', UseState, 'Give a component memory.'],
  ['Lists & Conditions', Lists, 'Render dynamic data.'],
  ['Forms', Forms, 'Controlled inputs and validation.'],
  ['useEffect', UseEffect, 'Sync with timers, APIs and the browser.'],
  ['useRef', UseRef, 'Remember values without re-rendering.'],
  ['useContext', UseContext, 'Share data without prop drilling.'],
  ['useReducer', UseReducer, 'Organise related state updates.'],
  ['useMemo & useCallback', Memo, 'Avoid unnecessary work.'],
  ['Custom Hooks', CustomHooks, 'Reuse your own stateful logic.'],
]

// Same order as LESSONS
const SOURCES = [
  JsxCode, PropsCode, EventsCode, UseStateCode, ListsCode, FormsCode, UseEffectCode, UseRefCode, UseContextCode, UseReducerCode, MemoCode, CustomHooksCode,
]

export default function App() {
  const [page, setPage] = useState('learn')
  const [active, setActive] = useState(0)
  const [title, Demo, summary] = LESSONS[active]

  function goTo(index) {
    setActive(index)
    window.scrollTo(0, 0)
  }

  return (
    <>
      <nav className="top">
        <strong> Week 01 React Journey</strong>
        <div className="row">
          <button className={page === 'learn' ? 'on' : ''} onClick={() => setPage('learn')}>Learn</button>
          <button className={page === 'portfolio' ? 'on' : ''} onClick={() => setPage('portfolio')}>Portfolio</button>
        </div>
      </nav>

      {page === 'portfolio' ? (
        <main><Portfolio /></main>
      ) : (
        <main className="layout">
          <aside>
            {LESSONS.map(([name], i) => (
              <button key={name} className={i === active ? 'on' : ''} onClick={() => goTo(i)}>
                {i + 1}. {name}
              </button>
            ))}
          </aside>
          <div>
            {/* key resets demo state and code panels when the lesson changes */}
            <Lesson key={title} title={title} summary={summary} Demo={Demo} source={SOURCES[active]} content={CONTENT[active]} />
            <div className="pager">
              <button disabled={active === 0} onClick={() => goTo(active - 1)}>Previous lesson</button>
              <button disabled={active === LESSONS.length - 1} onClick={() => goTo(active + 1)}>Next lesson</button>
            </div>
          </div>
        </main>
      )}
    </>
  )
}
