import specialAttacks from '../js/index';

describe('specialAttacks', () => {
  it('extraction of spec.attack', () => {
    const character = {
      name: 'Лучник',
      type: 'Bowman',
      health: 50,
      level: 3,
      attack: 40,
      defence: 10,
      special: [
        {
          id: 8,
          name: 'Двойной выстрел',
          icon: 'http://...',
          description: 'Двойной выстрел наносит двойной урон'
        }
      ]
    };
    
    const result = specialAttacks(character);
    
    expect(result).toEqual([
      {
        id: 8,
        name: 'Двойной выстрел',
        icon: 'http://...',
        description: 'Двойной выстрел наносит двойной урон'
      }
    ]);
  });
  
  it('default description', () => {
    const character = {
      name: 'Лучник',
      type: 'Bowman',
      health: 50,
      level: 3,
      attack: 40,
      defence: 10,
      special: [
        {
          id: 9,
          name: 'Нокаутирующий удар',
          icon: 'http://...'
        }
      ]
    };
    
    const result = specialAttacks(character);
    
    expect(result).toEqual([
      {
        id: 9,
        name: 'Нокаутирующий удар',
        icon: 'http://...',
        description: 'Описание недоступно'
      }
    ]);
  });
  
  it('empty special array is missing', () => {
    const character = {
      name: 'Лучник',
      type: 'Bowman',
      health: 50,
      level: 3,
      attack: 40,
      defence: 10
    };
    
    const result = specialAttacks(character);
    
    expect(result).toEqual([]);
  });
  
  it('empty array special empty', () => {
    const character = {
      name: 'Лучник',
      type: 'Bowman',
      health: 50,
      level: 3,
      attack: 40,
      defence: 10,
      special: []
    };
    
    const result = specialAttacks(character);
    
    expect(result).toEqual([]);
  });
});