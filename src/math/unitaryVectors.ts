import pitagoras from "./pitagoras";

type unitaryVectorProp = {
  v1: { x: number; y: number; z?: number };
  norma: number;
};

export const unitaryVector = ({ v1, norma }: unitaryVectorProp) => {
  const power = pitagoras(v1.x, v1.y, v1.z);

  const vec1 = `${norma * v1.x}/${power}`;
  const vec2 = `${norma * v1.y}/${power}`;

  return { vec1, vec2 };
};
