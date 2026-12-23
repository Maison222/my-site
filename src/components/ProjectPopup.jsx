import { useEffect, useRef } from 'react'
import ProjectInfo from './ProjectInfo.jsx'

export default function ProjectPopup({ project, onClose }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog.open) dialog.showModal()
    document.body.style.overflow = 'hidden' // stops the page behind from scrolling
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <dialog
      ref={ref}
      className="popup"
      aria-labelledby="popup-title"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
    >
      <div className="popup-inside">
        <button type="button" className="popup-close" aria-label="Close" onClick={() => ref.current.close()}>
          <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
            <path d="M3 3 L17 17 M17 3 L3 17" stroke="currentColor" strokeWidth="2.5" />
          </svg>
        </button>
        <ProjectInfo project={project} titleId="popup-title" />
      </div>
    </dialog>
  )
}
