import React, { useState } from 'react'


function NewPlayer() {

  const [form, setForm] = useState({
    name: "",
    birth_date: "",
    world_ch_won: "",
    profile_url: "",
    image_url: ""
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: value
    }));
  }

  function felvitel(e) {
    e.preventDefault();

    fetch("https://darts.sulla.hu/darts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        ...form
      })
    })
      .then(res => {
        if (!res.ok) {
          throw new Error("Hiba a felvitel során");
        }
        return res.json();
      })
      .then(data => {
        alert("Sikeres felvitel!");
        setForm({
          name: "",
          birth_date: "",
          world_ch_won: "",
          profile_url: "",
          image_url: ""
        });
      })
      .catch(err => {
        console.error("Hiba: " + err.message);
      });
  }

    
  return (
    <div>
      <div className="container mt-5 d-flex justify-content-center">
        <div className="card shadow" style={{maxWidth: '500px', width: '100%'}}>
          <div className="card-header bg-dark text-white text-center">
            <h4>Új játékos</h4>
          </div>
          <div className="card-body">
            <form onSubmit={felvitel}>
              <div className="mb-3">
                <label htmlFor="name" className="form-label">Név</label>
                <input type="text" className="form-control" id="name" name="name" value={form.name} onChange={handleChange} placeholder="Játékos neve"/>
              </div>
              <div className="mb-3">
                <label htmlFor="birth_date" className="form-label">Születési dátum</label>
                <input type="text" className="form-control" id="birth_date" name="birth_date" value={form.birth_date} onChange={handleChange} placeholder="YYYY-MM-DD" />
              </div>
              <div className="mb-3">
                <label htmlFor="world_ch_won" className="form-label">Világbajnoki cím(ek)</label>
                <input type="number" className="form-control" id="world_ch_won" name="world_ch_won" value={form.world_ch_won} onChange={handleChange} min="0" placeholder="0"/>
              </div>
              <div className="mb-3">
                <label htmlFor="profile_url" className="form-label">Profil URL</label>
                <input type="text" className="form-control" id="profile_url" name="profile_url" value={form.profile_url} onChange={handleChange} placeholder="https://"/>
              </div>
              <div className="mb-3">
                <label htmlFor="image_url" className="form-label">Kép URL</label>
                <input type="text" className="form-control" id="image_url" name="image_url" value={form.image_url} onChange={handleChange} placeholder="https://"/>
              </div>
              <div className="d-grid">
                <button type="submit" className="btn btn-dark btn-lg">
                  <i className="bi bi-save me-2"></i>Felvitel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      </div>
  );
}

export default NewPlayer;