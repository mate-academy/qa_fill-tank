'use strict';

describe('fillTank', () => {
  const { fillTank } = require('./fillTank');

  function makeCustomer(money, maxTankCapacity, fuelRemains) {
    return { money, vehicle: { maxTankCapacity, fuelRemains } };
  }

  it('should be declared', () => {
    expect(fillTank).toBeInstanceOf(Function);
  });

  it('should fill a full tank when amount is not given', () => {
    const customer = makeCustomer(3000, 40, 8);

    fillTank(customer, 10);

    expect(customer.vehicle.fuelRemains).toBe(40);
    expect(customer.money).toBe(3000 - 32 * 10);
  });

  it('should pour only the requested amount', () => {
    const customer = makeCustomer(3000, 40, 8);

    fillTank(customer, 10, 10);

    expect(customer.vehicle.fuelRemains).toBe(18);
    expect(customer.money).toBe(2900);
  });

  it('should pour only what fits if amount exceeds free space', () => {
    const customer = makeCustomer(3000, 40, 30);

    fillTank(customer, 10, 100);

    expect(customer.vehicle.fuelRemains).toBe(40);
    expect(customer.money).toBe(3000 - 10 * 10);
  });

  it('should pour only what the customer can pay for', () => {
    const customer = makeCustomer(20, 40, 8);

    fillTank(customer, 10, 40);

    expect(customer.vehicle.fuelRemains).toBe(10);
    expect(customer.money).toBe(0);
  });

  it('should round the poured amount down to the tenth', () => {
    const customer = makeCustomer(23, 40, 8);

    fillTank(customer, 10);

    expect(customer.vehicle.fuelRemains).toBe(10.3);
    expect(customer.money).toBe(0);
  });

  it('should not pour when the amount is less than 2 liters', () => {
    const customer = makeCustomer(10, 40, 39);

    fillTank(customer, 10);

    expect(customer.vehicle.fuelRemains).toBe(39);
    expect(customer.money).toBe(10);
  });

  it('should round the price to the nearest hundredth', () => {
    const customer = makeCustomer(100, 40, 8);

    fillTank(customer, 3.333, 3);

    expect(customer.vehicle.fuelRemains).toBe(11);
    // 3 * 3.333 = 9.999, rounded to the nearest hundredth = 10
    expect(customer.money).toBe(90);
  });
});
