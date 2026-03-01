export default function specialAttacks(character) {
    const { special } = character;

    if (!special) {
        return [];
    }

  return special.map(({
    id,
    name,
    icon,
    description = 'Описание недоступно'
  }) => ({
    id,
    name,
    icon,
    description
  }));
}