import { useState } from 'react'

function TodoInput({ onAggiungi }) {
  const [testo, setTesto] = useState("")

  function gestisciSubmit(evento) {
    evento.preventDefault()          // blocca il ricaricamento della pagina
    if (testo.trim() === "") return  // niente task vuoti
    onAggiungi(testo.trim())         // chiedo al padre di aggiungere
    setTesto("")                     // svuoto il campo: è controllato
  }

  return (
    <form onSubmit={gestisciSubmit}>
      <input
        type="text"
        value={testo}
        onChange={e => setTesto(e.target.value)}
        placeholder="Scrivi qui un task..."
      />
      <button type="submit">Aggiungi</button>
    </form>
  )
}

export default TodoInput