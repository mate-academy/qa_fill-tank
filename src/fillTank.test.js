'use strict';

const { fillTank } = require('./fillTank');

describe('fillTank', () => {
  test('should fill the requested amount', () => {
    const customer = {
      money: 100,
      vehicle: {
        maxTankCapacity: 40,
        fuelRemains: 8,
      },
    };

    expect(fillTank(customer, 2, 5)).toBeUndefined();
    expect(customer.vehicle.fuelRemains).toBe(13);
    expect(customer.money).toBe(90);
  });

  test('should fill the tank when amount is omitted', () => {
    const customer = {
      money: 1000,
      vehicle: {
        maxTankCapacity: 40,
        fuelRemains: 8,
      },
    };

    fillTank(customer, 2);

    expect(customer.vehicle.fuelRemains).toBe(40);
    expect(customer.money).toBe(936);
  });

  test('should not exceed tank capacity', () => {
    const customer = {
      money: 1000,
      vehicle: {
        maxTankCapacity: 40,
        fuelRemains: 35,
      },
    };

    fillTank(customer, 2, 10);

    expect(customer.vehicle.fuelRemains).toBe(40);
    expect(customer.money).toBe(990);
  });

  test('should fill only what customer can afford', () => {
    const customer = {
      money: 10,
      vehicle: {
        maxTankCapacity: 40,
        fuelRemains: 8,
      },
    };

    fillTank(customer, 2, 10);

    expect(customer.vehicle.fuelRemains).toBe(13);
    expect(customer.money).toBe(0);
  });

  test('should round fuel to tenths', () => {
    const customer = {
      money: 100,
      vehicle: {
        maxTankCapacity: 40,
        fuelRemains: 8,
      },
    };

    fillTank(customer, 1, 3.29);

    expect(customer.vehicle.fuelRemains).toBe(11.2);
    expect(customer.money).toBe(96.8);
  });

  test('should not fill less than 2 liters', () => {
    const customer = {
      money: 100,
      vehicle: {
        maxTankCapacity: 40,
        fuelRemains: 8,
      },
    };

    fillTank(customer, 1, 1.99);

    expect(customer.vehicle.fuelRemains).toBe(8);
    expect(customer.money).toBe(100);
  });

  test('should fill exactly 2 liters', () => {
    const customer = {
      money: 100,
      vehicle: {
        maxTankCapacity: 40,
        fuelRemains: 8,
      },
    };

    fillTank(customer, 1, 2);

    expect(customer.vehicle.fuelRemains).toBe(10);
    expect(customer.money).toBe(98);
  });

  test('should round fuel price to hundredths', () => {
    const customer = {
      money: 100,
      vehicle: {
        maxTankCapacity: 40,
        fuelRemains: 8,
      },
    };

    fillTank(customer, 1.238, 2);

    expect(customer.vehicle.fuelRemains).toBe(10);
    expect(customer.money).toBe(97.52);
  });
});
