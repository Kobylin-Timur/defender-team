/**
 * Класс команды персонажей
 */
export default class Team {
  constructor() {
    this.members = new Set();
  }

  /**
   * Добавляет персонажа в команду
   * @param {Character} character
   * @throws {Error} если персонаж уже в команде
   */
  add(character) {
    if (this.members.has(character)) {
      throw new Error('Character already in team');
    }
    this.members.add(character);
  }

  /**
   * Добавляет нескольких персонажей в команду
   * @param  {...Character} characters
   */
  addAll(...characters) {
    for (const character of characters) {
      // addAll не генерирует ошибку при дубликатах
      this.members.add(character);
    }
  }

  /**
   * Возвращает массив персонажей команды
   * @returns {Character[]}
   */
  toArray() {
    return Array.from(this.members);
  }
}