import Character from './Character.js';
import Team from './Team.js';

describe('Team', () => {
  let team;
  let char1;
  let char2;

  beforeEach(() => {
    team = new Team();
    char1 = new Character('Warrior', 'sword');
    char2 = new Character('Mage', 'staff');
  });

  describe('add', () => {
    test('добавляет нового персонажа в команду', () => {
      team.add(char1);
      expect(team.members.has(char1)).toBe(true);
      expect(team.toArray()).toHaveLength(1);
    });

    test('бросает ошибку при попытке добавить дубликат', () => {
      team.add(char1);
      expect(() => team.add(char1)).toThrow('Character already in team');
    });

    test('позволяет добавить разных персонажей', () => {
      team.add(char1);
      team.add(char2);
      expect(team.members.size).toBe(2);
    });
  });

  describe('addAll', () => {
    test('добавляет нескольких персонажей', () => {
      team.addAll(char1, char2);
      expect(team.members.size).toBe(2);
      expect(team.toArray()).toEqual([char1, char2]);
    });

    test('не бросает ошибку при дубликатах', () => {
      team.add(char1);
      expect(() => team.addAll(char1, char2)).not.toThrow();
      expect(team.members.size).toBe(2); // char1 не добавился повторно
    });

    test('работает с пустым списком аргументов', () => {
      team.addAll();
      expect(team.members.size).toBe(0);
    });
  });

  describe('toArray', () => {
    test('возвращает пустой массив для пустой команды', () => {
      expect(team.toArray()).toEqual([]);
    });

    test('возвращает массив с персонажами', () => {
      team.add(char1);
      team.add(char2);
      const result = team.toArray();
      expect(Array.isArray(result)).toBe(true);
      expect(result).toContain(char1);
      expect(result).toContain(char2);
    });

    test('возвращает новый массив при каждом вызове', () => {
      team.add(char1);
      const arr1 = team.toArray();
      const arr2 = team.toArray();
      expect(arr1).not.toBe(arr2);
      expect(arr1).toEqual(arr2);
    });
  });
});