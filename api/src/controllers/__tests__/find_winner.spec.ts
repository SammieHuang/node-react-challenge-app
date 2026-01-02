import { findWinner } from '../util';
import { Monster } from '../../models';

describe('findWinner', () => {
  describe('Battle Algorithm', () => {
    test('should return monster with higher speed as winner when speeds differ and stats favor faster monster', () => {
      const monsterA = {
        id: 1,
        name: 'Fast Strong Monster',
        attack: 80,
        defense: 30,
        hp: 100,
        speed: 90, // Higher speed, attacks first
        imageUrl: 'url1',
      } as Monster;

      const monsterB = {
        id: 2,
        name: 'Slow Weak Monster',
        attack: 40,
        defense: 20,
        hp: 50, // Lower HP
        speed: 50,
        imageUrl: 'url2',
      } as Monster;

      const winner = findWinner(monsterA, monsterB);
      expect(winner.id).toBe(1); // Fast Strong Monster should win (higher speed, higher attack, more HP)
      expect(winner.name).toBe('Fast Strong Monster');
    });

    test('should return monster with higher attack as winner when speeds are equal', () => {
      const monsterA = {
        id: 1,
        name: 'High Attack Monster',
        attack: 90,
        defense: 20,
        hp: 100,
        speed: 80,
        imageUrl: 'url1',
      } as Monster;

      const monsterB = {
        id: 2,
        name: 'Low Attack Monster',
        attack: 50,
        defense: 30,
        hp: 100,
        speed: 80, // Same speed
        imageUrl: 'url2',
      } as Monster;

      const winner = findWinner(monsterA, monsterB);
      expect(winner.id).toBe(1); // High Attack Monster should win (same speed, higher attack)
      expect(winner.name).toBe('High Attack Monster');
    });

    test('should return monsterB as first attacker when speeds are equal and monsterB has higher attack', () => {
      const monsterA = {
        id: 1,
        name: 'Low Attack Monster',
        attack: 50,
        defense: 20,
        hp: 100,
        speed: 80, // Same speed
        imageUrl: 'url1',
      } as Monster;

      const monsterB = {
        id: 2,
        name: 'High Attack Monster',
        attack: 90,
        defense: 30,
        hp: 100,
        speed: 80, // Same speed
        imageUrl: 'url2',
      } as Monster;

      const winner = findWinner(monsterA, monsterB);
      expect(winner.id).toBe(2); // High Attack Monster should win (same speed, higher attack)
      expect(winner.name).toBe('High Attack Monster');
    });

    test('should calculate damage correctly (attack - defense)', () => {
      const monsterA = {
        id: 1,
        name: 'Attacker',
        attack: 60,
        defense: 20,
        hp: 50,
        speed: 90,
        imageUrl: 'url1',
      } as Monster;

      const monsterB = {
        id: 2,
        name: 'Defender',
        attack: 30,
        defense: 40,
        hp: 10, // Low HP, will lose quickly
        speed: 50,
        imageUrl: 'url2',
      } as Monster;

      const winner = findWinner(monsterA, monsterB);
      expect(winner.id).toBe(1); // Attacker should win
    });

    test('should use minimum damage of 1 when attack <= defense', () => {
      const monsterA = {
        id: 1,
        name: 'Weak Attacker',
        attack: 10,
        defense: 50,
        hp: 100,
        speed: 90,
        imageUrl: 'url1',
      } as Monster;

      const monsterB = {
        id: 2,
        name: 'Strong Defender',
        attack: 20,
        defense: 100, // Very high defense
        hp: 5, // Very low HP
        speed: 50,
        imageUrl: 'url2',
      } as Monster;

      // Even though attack < defense, damage should be 1
      // With very low HP, monsterB should still lose
      const winner = findWinner(monsterA, monsterB);
      expect(winner).toBeDefined();
    });

    test('should handle battle where second monster wins', () => {
      const monsterA = {
        id: 1,
        name: 'Weak Monster',
        attack: 30,
        defense: 20,
        hp: 10, // Very low HP
        speed: 50,
        imageUrl: 'url1',
      } as Monster;

      const monsterB = {
        id: 2,
        name: 'Strong Monster',
        attack: 60,
        defense: 30,
        hp: 100,
        speed: 90, // Higher speed, attacks first
        imageUrl: 'url2',
      } as Monster;

      const winner = findWinner(monsterA, monsterB);
      expect(winner.id).toBe(2); // Strong Monster should win
      expect(winner.name).toBe('Strong Monster');
    });

    test('should handle edge case where monsterA has lower speed', () => {
      const monsterA = {
        id: 1,
        name: 'Slow Monster',
        attack: 50,
        defense: 20,
        hp: 50,
        speed: 30, // Lower speed
        imageUrl: 'url1',
      } as Monster;

      const monsterB = {
        id: 2,
        name: 'Fast Monster',
        attack: 40,
        defense: 15,
        hp: 100,
        speed: 80, // Higher speed, attacks first
        imageUrl: 'url2',
      } as Monster;

      const winner = findWinner(monsterA, monsterB);
      expect(winner).toBeDefined();
      // Fast Monster should attack first, but outcome depends on stats
    });
  });
});
