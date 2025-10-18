type getPointProps = {
  v1: {
    x: number;
    y: number;
    z?: number;
  };
  x: {
    i: number;
    j: number;
    k?: number;
  };
};

// Si tienes el punto final y quieres sacar el inicial
export const getInitialPoint = ({ v1, x }: getPointProps) => {
  const res = { i: v1.x - x.i, j: v1.y - x.j, k: v1.z - x.k };

  return res;
};

// Si tienes el punto inicial y quieres sacar el final
export const getFinalPoint = ({ v1, x }: getPointProps) => {
  const res = { i: v1.x + x.i, j: v1.y + x.j, k: v1.z + x.k };
  return res;
};
