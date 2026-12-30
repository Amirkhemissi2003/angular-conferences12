// Modèle d'une conférence (les données viennent du backend json-server)
export interface Conference {
  id: number;
  titre: string;
  description: string;
  date: string;        // format ISO 'aaaa-mm-jj' : c'est ce que renvoie le backend (JSON)
  lieu: string;
  prix: number;
  imageUrl: string;
  nbPlaces: number;
  category: string;
  nbLikes: number;
}
