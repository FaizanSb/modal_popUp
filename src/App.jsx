import { useState } from 'react'

import './App.css'

function App() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <h1>Click the button to open the modal</h1>

      <button className="btn btn-primary" onClick={() => setShowModal(true)}>
        Open Modal
      </button>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Welcome Faizan!</h2>
            <p>This is my first modal popup.</p>
            <button onClick={() => setShowModal(false)}>
              Close Modal
            </button>
          </div>
        </div>
      )}

    </>
  )
}

export default App
