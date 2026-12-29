'use strict';

describe('fillTank', () => {
  const { fillTank } = require('./fillTank');

  it('should be declared', () => {
    expect(fillTank).toBeInstanceOf(Function);
  });

  it('the amount data no info, then full tank is ordered.', () => {
    const customer = {
      money: 3000,
      vehicle: {
        maxTankCapacity: 40,
        fuelRemains: 8,
      },
    };

    expect(fillTank(customer, 10)).toBeUndefined();
    expect(customer.vehicle.fuelRemains).toBe(40);
    expect(customer.money).toBe(2680);
  });

  it('the amount > the tank can accommodate, pour fit.', () => {
    const customer = {
      money: 3000,
      vehicle: {
        maxTankCapacity: 40,
        fuelRemains: 0,
      },
    };

    expect(fillTank(customer, 15, 50)).toBeUndefined();
    expect(customer.vehicle.fuelRemains).toBe(40);
    expect(customer.money).toBe(2400);
  });

  it('fill in only what the client can pay.', () => {
    const customer = {
      money: 100,
      vehicle: {
        maxTankCapacity: 40,
        fuelRemains: 1,
      },
    };

    expect(fillTank(customer, 10, 10)).toBeUndefined();
    expect(customer.vehicle.fuelRemains).toBe(11);
    expect(customer.money).toBe(0);
  });

  it('Round amount by discarding number to the tenth part.', () => {
    const customer = {
      money: 51.79,
      vehicle: {
        maxTankCapacity: 40,
        fuelRemains: 20,
      },
    };

    expect(fillTank(customer, 10, 12.1)).toBeUndefined();
    expect(customer.vehicle.fuelRemains).toBe(25.1);
    expect(customer.money).toBe(0.7899999999999991);
  });

  it('the poured amount is less than 2 liters, do not pour at all.', () => {
    const customer = {
      money: 50,
      vehicle: {
        maxTankCapacity: 40,
        fuelRemains: 39,
      },
    };

    expect(fillTank(customer, 10, 5)).toBeUndefined();
    expect(customer.vehicle.fuelRemains).toBe(39);
    expect(customer.money).toBe(50);
  });

  it('Round the price fuel the to the nearest hundredth part.', () => {
    const customer = {
      money: 100,
      vehicle: {
        maxTankCapacity: 40,
        fuelRemains: 20,
      },
    };

    expect(fillTank(customer, 12.57, 5.1)).toBeUndefined();
    expect(customer.vehicle.fuelRemains).toBe(25.1);
    expect(customer.money).toBe(35.89);
  });
});
