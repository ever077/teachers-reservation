import { useState, useEffect } from 'react';
import { API_URL } from './config';

function App() {
  // Estados del formulario
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [title, setTitle] = useState('');
  const [academicArea, setAcademicArea] = useState('');
  const [dedication, setDedication] = useState('');
  const [experienceYear, setExperienceYear] = useState(0);

  const [teachers, setTeachers] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    loadTeachers();
  }, []);

  const loadTeachers = async () => {
    try {
      const response = await fetch(`${API_URL}/teachers`);
      if (response.ok) {
        const data = await response.json();
        setTeachers(data);
      }
    } catch {
      alert('Ups... ha ocurrido un error inesperado');
    }
  };

  const clearForm = () => {
    setName('');
    setEmail('');
    setPhone('');
    setTitle('');
    setAcademicArea('');
    setDedication('');
    setExperienceYear(0);
    setEditIndex(null);
  };

  const registerTeacher = async (e) => {
    e.preventDefault();
    const payload = {
      name,
      email,
      phone,
      title,
      academic_area: academicArea,
      dedication,
      experience_years: experienceYear,
    };

    const url = editIndex !== null 
      ? `${API_URL}/teachers/${teachers[editIndex].id}` 
      : `${API_URL}/teachers`;
    
    const method = editIndex !== null ? 'PUT' : 'POST'; // ACTUALIZAR / REGISTRAR

    try {
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok) {
        if (editIndex !== null) {
          // ACTUALIZAR
          const newTeachers = [...teachers];
          newTeachers[editIndex] = { ...payload, id: teachers[editIndex].id };
          setTeachers(newTeachers);
        } else {
          // REGISTRAR
          setTeachers([...teachers, data]);
        }
        clearForm();
        alert(editIndex !== null ? 'Actualizado!' : 'Registrado!');
      } else {
        alert(data.error || 'Error al actualizar el docente');
      }
    } catch {
      alert('Ups... ha ocurrido un error inesperado');
    }
  };

  const deleteTeacher = async (id) => {
    if (!window.confirm('¿Estás seguro de eliminar este docente? Si confirma, no podrás recuperarlo.')) return;
    try {
      const response = await fetch(`${API_URL}/teachers/${id}`, { method: 'DELETE' });
      if (response.ok) {
        setTeachers(teachers.filter(t => t.id !== id));
      } else {
        alert('Error al eliminar el doceente');
      }
    } catch {
      alert('Ups... ha ocurrido un error inesperado');
    }
  };

  const editTeacher = (index) => {
    const t = teachers[index];
    setName(t.name);
    setEmail(t.email);
    setPhone(t.phone);
    setTitle(t.title);
    setAcademicArea(t.academic_area);
    setDedication(t.dedication);
    setExperienceYear(t.experience_years);
    setEditIndex(index);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8 font-sans text-gray-900">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <header className="mb-8 text-center md:text-left border-b border-gray-200 pb-6">
          <h1 className="text-3xl font-extrabold text-indigo-700">Gestión de Docentes</h1>
          <p className="text-gray-500 mt-1">Registro de datos académicos y contacto institucional</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Formulario */}
          <section className="lg:col-span-1 bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-fit">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <span className="w-2 h-6 bg-indigo-600 rounded-full"></span>
              {editIndex !== null ? 'Editar Docente' : 'Nuevo Registro'}
            </h2>
            
            <form className="space-y-4" onSubmit={registerTeacher}>
              {[
                { label: 'Nombre completo', val: name, set: setName, type: 'text', ph: 'Ej. María López' },
                { label: 'Email institucional', val: email, set: setEmail, type: 'email', ph: 'nombre@universidad.edu' },
                { label: 'Teléfono', val: phone, set: setPhone, type: 'text', ph: 'Ej. +57 300 1234567' },
                { label: 'Título máximo', val: title, set: setTitle, type: 'text', ph: 'Doctorado...' },
                { label: 'Área académica', val: academicArea, set: setAcademicArea, type: 'text', ph: 'Ingeniería...' },
                { label: 'Dedicación', val: dedication, set: setDedication, type: 'text', ph: 'Tiempo completo...' },
              ].map((input, idx) => (
                <div key={idx}>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">{input.label}</label>
                  <input
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
                    type={input.type}
                    value={input.val}
                    onChange={(e) => input.set(e.target.value)}
                    placeholder={input.ph}
                    required
                  />
                </div>
              ))}

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Años de experiencia</label>
                <input
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  type="number"
                  value={experienceYear}
                  onChange={(e) => setExperienceYear(Number(e.target.value))}
                />
              </div>

              <div className="flex gap-2 pt-4">
                <button 
                  type="submit"
                  className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg transition-colors shadow-md shadow-indigo-200 hover:cursor-pointer"
                >
                  {editIndex !== null ? 'Guardar Cambios' : 'Registrar'}
                </button>
                {editIndex !== null && (
                  <button 
                    type="button"
                    onClick={clearForm}
                    className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-2 px-4 rounded-lg hover:cursor-pointer"
                  >
                    Cancelar
                  </button>
                )}
              </div>
            </form>
          </section>

          {/* Tabla */}
          <section className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <th className="p-4 text-xs font-bold uppercase text-gray-500">Docente</th>
                      <th className="py-4 px-1 text-xs font-bold uppercase text-gray-500">Teléfono</th>
                      <th className="p-4 text-xs font-bold uppercase text-gray-500">Título / Área</th>
                      <th className="p-4 text-xs text-center font-bold uppercase text-gray-500">Años</th>
                      <th className="p-4 text-xs text-center font-bold uppercase text-gray-500">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {teachers.map((reg, idx) => (
                      <tr key={reg.id ?? idx} className="hover:bg-blue-50/50 transition-colors">
                        <td className="p-4">
                          <div className="font-bold text-gray-800">{reg.name}</div>
                          <div className="text-sm text-gray-500">{reg.email}</div>
                        </td>
                        <td className="py-4 px-1">
                          <span className="inline-block text-gray-700 text-sm font-mono">{reg.phone}</span>
                        </td>
                        <td className="p-4">
                          <div className="text-sm font-medium text-gray-700">{reg.title}</div>
                          <div className="text-xs text-indigo-600">{reg.academic_area}</div>
                        </td>
                        <td className="p-4">
                          <span className="inline-block px-2 py-1 bg-gray-100 rounded text-sm font-mono">{reg.experience_years}</span>
                        </td>
                        <td className="p-4">
                          <div className="flex gap-3">
                            <button
                              onClick={() => editTeacher(idx)}
                              className="py-1 px-2 text-indigo-600 hover:text-indigo-50 hover:bg-indigo-600 border-2 border-indigo-600 rounded-[5px] text-sm font-bold hover:cursor-pointer"
                            >
                              Editar
                            </button>
                            <button
                              onClick={() => deleteTeacher(reg.id)}
                              className="py-1 px-2 text-red-600 hover:text-red-50 hover:bg-red-600 border-2 border-red-600 rounded-[5px] text-sm font-bold hover:cursor-pointer"
                            >
                              Eliminar
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {teachers.length === 0 && (
                      <tr>
                        <td colSpan="4" className="p-8 text-center text-gray-400 italic">No hay docentes registrados aún.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}

export default App;