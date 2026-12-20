'use strict';

describe('fillTank', () => {
  const { fillTank } = require('./fillTank');

  it('should be declared', () => {
    expect(typeof fillTank).toBe('function');
  });

  it('should fill the tank and return undefined', () => {
    const customer = {
      money: 100,
      vehicle: {
        maxTankCapacity: 50,
        fuelRemains: 10,
      },
    };
    const fuelPrice = 2;
    const amount = 20;

    const result = fillTank(customer, fuelPrice, amount);

    expect(result).toBeUndefined();
    expect(customer.vehicle.fuelRemains).toBe(30);
    expect(customer.money).toBe(60);
  });

  it('should pour only what fits if amount exceeds the free space', () => {
    const customer = {
      money: 100,
      vehicle: {
        maxTankCapacity: 50,
        fuelRemains: 40,
      },
    };
    const fuelPrice = 2;
    const amount = 20;

    fillTank(customer, fuelPrice, amount);
    expect(customer.vehicle.fuelRemains).toBe(50);
    expect(customer.money).toBe(80);
  });

  it('should fill only what the customer can afford', () => {
    const customer = {
      money: 10,
      vehicle: {
        maxTankCapacity: 50,
        fuelRemains: 10,
      },
    };
    const fuelPrice = 2;
    const amount = 20;

    fillTank(customer, fuelPrice, amount);

    expect(customer.vehicle.fuelRemains).toBe(15);
    expect(customer.money).toBe(0);
  });

  it('should fill full tank when amount is not given', () => {
    const customer = {
      money: 100,
      vehicle: {
        maxTankCapacity: 50,
        fuelRemains: 10,
      },
    };
    const fuelPrice = 2;

    fillTank(customer, fuelPrice);

    expect(customer.vehicle.fuelRemains).toBe(50);

    expect(customer.money).toBe(20);
  });

  it('should not pour if poured amount is less than 2 liters', () => {
    const customer = {
      money: 100,
      vehicle: {
        maxTankCapacity: 50,
        fuelRemains: 10,
      },
    };
    const fuelPrice = 2;
    const amount = 1.5;

    fillTank(customer, fuelPrice, amount);

    expect(customer.vehicle.fuelRemains).toBe(10);
    expect(customer.money).toBe(100);
  });

  it('should discard extra decimals to tenths for liters', () => {
    const customer = {
      money: 100,
      vehicle: {
        maxTankCapacity: 50,
        fuelRemains: 10,
      },
    };
    const fuelPrice = 3;
    const amount = 10.56;

    fillTank(customer, fuelPrice, amount);

    expect(customer.vehicle.fuelRemains).toBe(20.5);
    expect(customer.money).toBe(68.5);
  });

  it('should round total price to the nearest hundredth part', () => {
    const customer = {
      money: 100,
      vehicle: {
        maxTankCapacity: 50,
        fuelRemains: 10,
      },
    };
    const fuelPrice = 1.555;
    const amount = 3;

    fillTank(customer, fuelPrice, amount);

    expect(customer.vehicle.fuelRemains).toBe(13);
    expect(customer.money).toBe(95.33);
  });
});
