/** A wreath for the front of a door: needles, berries and a red bow. */
export function DoorWreath({
  position,
}: {
  position: [number, number, number]
}) {
  return (
    <group position={position}>
      <mesh castShadow>
        <torusGeometry args={[0.3, 0.095, 6, 14]} />
        <meshStandardMaterial color="#2f6b3f" flatShading roughness={0.95} />
      </mesh>
      {[0.5, 1.6, 2.7, 3.7, 5.7].map((a) => (
        <mesh key={a} position={[Math.cos(a) * 0.3, Math.sin(a) * 0.3, 0.09]}>
          <icosahedronGeometry args={[0.05, 0]} />
          <meshStandardMaterial color="#c0392b" flatShading />
        </mesh>
      ))}
      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[side * 0.12, -0.31, 0.1]}
          rotation={[0, 0, side * 0.45]}
        >
          <boxGeometry args={[0.2, 0.13, 0.05]} />
          <meshStandardMaterial color="#c0392b" flatShading />
        </mesh>
      ))}
    </group>
  )
}
