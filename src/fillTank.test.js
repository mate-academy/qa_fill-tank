'use strict';

describe('fillTank', () => {
  const { fillTank } = require('./fillTank');

  it('should be declared', () => {
    expect(fillTank).toBeInstanceOf(Function);
  });

  it('should fill the tank when amount is not provided', () => {
    const customer = {
      money: 1000,
      vehicle: {
        maxTankCapacity: 40,
        fuelRemains: 8,
      },
    };

    fillTank(customer, 10);

    expect(customer.vehicle.fuelRemains).toBe(40);
    expect(customer.money).toBe(680);
  });

  it('should not pour more fuel than the tank can accommodate', () => {
    const customer = {
      money: 1000,
      vehicle: {
        maxTankCapacity: 40,
        fuelRemains: 35,
      },
    };

    fillTank(customer, 10, 20);

    expect(customer.vehicle.fuelRemains).toBe(40);
    expect(customer.money).toBe(950);
  });

  it('should pour only the amount the customer can afford', () => {
    const customer = {
      money: 10,
      vehicle: {
        maxTankCapacity: 40,
        fuelRemains: 0,
      },
    };

    fillTank(customer, 3, 10);

    expect(customer.vehicle.fuelRemains).toBe(3.3);
    expect(customer.money).toBeCloseTo(0.1);
  });

  it('should round the poured fuel down to tenths', () => {
    const customer = {
      money: 100,
      vehicle: {
        maxTankCapacity: 40,
        fuelRemains: 0,
      },
    };

    fillTank(customer, 2, 5.29);

    expect(customer.vehicle.fuelRemains).toBe(5.2);
    expect(customer.money).toBe(89.6);
  });

  it('should not pour less than 2 liters', () => {
    const customer = {
      money: 100,
      vehicle: {
        maxTankCapacity: 40,
        fuelRemains: 5,
      },
    };

    fillTank(customer, 10, 1.9);

    expect(customer.vehicle.fuelRemains).toBe(5);
    expect(customer.money).toBe(100);
  });

  it('should round the fuel price to hundredths', () => {
    const customer = {
      money: 10,
      vehicle: {
        maxTankCapacity: 40,
        fuelRemains: 0,
      },
    };

    fillTank(customer, 1.239, 2.5);

    expect(customer.vehicle.fuelRemains).toBe(2.5);
    expect(customer.money).toBe(6.9);
  });

  it('should return undefined', () => {
    const customer = {
      money: 100,
      vehicle: {
        maxTankCapacity: 40,
        fuelRemains: 0,
      },
    };

    expect(fillTank(customer, 10, 5)).toBeUndefined();
  });
});
