import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { PawPrint, Bone } from "lucide-react";

const menus = [
  {
    id: 1,
    nombre: "Menú Energético",
    descripcion: "Ideal para pitbulls activos y musculosos. Alto en proteínas y grasas saludables.",
    ingredientes: ["Carne de res magra", "Hígado de pollo", "Zanahoria rallada", "Aceite de coco"],
    imagen: "https://images.unsplash.com/photo-1560807707-8cc77767d783",
  },
  {
    id: 2,
    nombre: "Menú Digestivo",
    descripcion: "Favorece el sistema digestivo con ingredientes suaves y ricos en fibra.",
    ingredientes: ["Pollo", "Calabaza cocida", "Manzana", "Yogur natural"],
    imagen: "https://images.unsplash.com/photo-1598136490944-b338bb08e7b5",
  },
  {
    id: 3,
    nombre: "Menú de Mantenimiento",
    descripcion: "Balanceado para pitbulls adultos con actividad moderada.",
    ingredientes: ["Pavo molido", "Espinaca", "Huevo cocido", "Semillas de chía"],
    imagen: "https://images.unsplash.com/photo-1624476364740-bffbe9da97f1",
  },
  {
    id: 4,
    nombre: "Menú Marino",
    descripcion: "Fuente de omega-3 para piel y pelaje brillantes.",
    ingredientes: ["Salmón fresco", "Brócoli", "Zanahoria", "Aceite de pescado"],
    imagen: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
  },
];

export default function App() {
  const [selected, setSelected] = useState(null);
  const [peso, setPeso] = useState(0);
  const [racion, setRacion] = useState(null);

  const calcularRacion = () => {
    // Cálculo simple: 3% del peso corporal diario
    const gramos = peso * 1000 * 0.03;
    setRacion(gramos.toFixed(0));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-lime-100 to-emerald-200 p-8">
      <header className="text-center mb-10">
        <motion.h1
          className="text-4xl font-bold text-emerald-800 mb-2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Menús BARF para Pitbulls
        </motion.h1>
        <p className="text-emerald-700">Selecciona un plan nutricional adaptado a la energía de tu compañero.</p>
      </header>

      {/* Sección de cálculo de ración */}
      <motion.div
        className="max-w-md mx-auto mb-10 bg-white shadow-lg rounded-2xl p-6 border border-emerald-200"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-xl font-semibold text-emerald-800 mb-3 flex items-center gap-2">
          <PawPrint className="text-lime-600" /> Calcula la ración diaria BARF
        </h2>
        <p className="text-gray-600 mb-3 text-sm">Introduce el peso de tu pitbull en kilogramos para conocer su ración diaria estimada (3% de su peso corporal).</p>
        <div className="flex gap-2 mb-3">
          <Input
            type="number"
            placeholder="Peso (kg)"
            value={peso}
            onChange={(e) => setPeso(e.target.value)}
            className="flex-1"
          />
          <Button onClick={calcularRacion} className="bg-emerald-600 hover:bg-emerald-700">
            Calcular
          </Button>
        </div>
        {racion && (
          <p className="text-emerald-800 font-semibold">Ración diaria estimada: {racion} g</p>
        )}
      </motion.div>

      {/* Menús BARF */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {menus.map((menu) => (
          <motion.div
            key={menu.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05 }}
          >
            <Card className="overflow-hidden shadow-lg border-none">
              <img src={menu.imagen} alt={menu.nombre} className="w-full h-48 object-cover" />
              <CardHeader>
                <CardTitle className="text-lg text-emerald-800 flex items-center gap-2">
                  <Bone className="text-lime-600" /> {menu.nombre}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-700 mb-2">{menu.descripcion}</p>
                <ul className="text-sm text-gray-600 list-disc pl-4 mb-4">
                  {menu.ingredientes.map((ing, i) => (
                    <li key={i}>{ing}</li>
                  ))}
                </ul>
                <Button variant="default" className="bg-emerald-600 hover:bg-emerald-700 w-full" onClick={() => setSelected(menu)}>
                  Ver detalles
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {selected && (
        <motion.div
          className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setSelected(null)}
        >
          <Card className="max-w-lg bg-white p-6 rounded-2xl shadow-xl" onClick={(e) => e.stopPropagation()}>
            <CardHeader>
              <CardTitle className="text-2xl text-emerald-800 flex items-center gap-2">
                <PawPrint className="text-lime-600" /> {selected.nombre}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <img src={selected.imagen} alt={selected.nombre} className="w-full h-56 object-cover rounded-xl mb-4" />
              <p className="text-gray-700 mb-2">{selected.descripcion}</p>
              <h3 className="font-semibold text-emerald-800 mb-2">Ingredientes detallados:</h3>
              <ul className="list-disc pl-4 text-gray-600 mb-4">
                {selected.ingredientes.map((ing, i) => (
                  <li key={i}>{ing}</li>
                ))}
              </ul>
              <Button className="w-full bg-emerald-700 hover:bg-emerald-800" onClick={() => setSelected(null)}>
                Cerrar
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
