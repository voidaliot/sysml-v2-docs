package VehicleSkeleton {
    private import ISQ::MassValue;
    private import SI::kg;

    // Account for the whole vehicle as three weighed assemblies.
    part def Chassis { attribute mass : MassValue; }
    part def Battery { attribute mass : MassValue; }
    part def DriveUnit { attribute mass : MassValue; }

    item def ElectricalEnergy;
    port def EnergyPort { out item energy : ElectricalEnergy; }

    part def TractionBattery :> Battery {
        port powerOut : EnergyPort;
    }

    part def ElectricMotor :> DriveUnit {
        port powerIn : ~EnergyPort;
    }

    interface def PowerLink {
        end supplier : EnergyPort;
        end consumer : ~EnergyPort;
    }

    abstract part def Vehicle {
        part chassis : Chassis;
        part battery : Battery;
        part driveUnit : DriveUnit;
        attribute totalMass : MassValue =
            chassis.mass + battery.mass + driveUnit.mass;
    }

    part def ElectricCar :> Vehicle {
        part :>> battery : TractionBattery;
        part :>> driveUnit : ElectricMotor;
        interface powerLink : PowerLink connect
            supplier ::> battery.powerOut to consumer ::> driveUnit.powerIn;
    }

    // The two battery alternatives are usages of existing definitions.
    part def LongRangeBattery :> TractionBattery;
    variation part def BatteryChoice :> TractionBattery {
        variant part standardPack : TractionBattery;
        variant part longRangePack : LongRangeBattery;
    }

    part myEV : ElectricCar {
        part :>> chassis   { attribute :>> mass = 1200 [kg]; }
        part :>> battery   { attribute :>> mass =  350 [kg]; }
        part :>> driveUnit { attribute :>> mass =  150 [kg]; }
    }

    item def StartCmd;
    item def StopCmd;
    state def VehicleState {
        entry; then parked;
        state parked;
        accept StartCmd then driving;
        state driving;
        accept StopCmd then parked;
    }

    action def Drive {
        first start;
        then action depart;
        then action travel;
        then action arrive;
        then done;
    }

    part tripVehicle : ElectricCar {
        perform action drive : Drive;
        exhibit state operatingMode : VehicleState;
    }
    allocate tripVehicle.drive to tripVehicle.driveUnit;

    part def Driver;
    use case def DriveToWork {
        subject car : Vehicle;
        actor driver : Driver;
        objective { doc /* Carry the driver to the workplace. */ }
    }

    calc def MassMargin {
        in limit : MassValue;
        in actual : MassValue;
        return margin : MassValue = limit - actual;
    }

    requirement def MaxMassLimit {
        subject car : Vehicle;
        attribute limit : MassValue;
        require constraint { car.totalMass <= limit }
    }

    requirement <'EV-01'> curbMass : MaxMassLimit {
        attribute :>> limit = 1800 [kg];
    }

    satisfy curbMass by myEV;

    analysis def MassBudget {
        subject car : Vehicle;
        in limit : MassValue;
        objective { doc /* Estimate how much mass the design can still accommodate. */ }
        return margin : MassValue = MassMargin(limit, car.totalMass);
    }

    analysis evBudget : MassBudget {
        subject car = myEV;
        in limit = curbMass.limit;
    }

    verification def MassVerification {
        doc /* Compare the independently weighed vehicle with the curb-mass limit. */
        subject car : Vehicle;
        in measuredMass : MassValue;
        objective { verify curbMass; }
        return verdict : VerificationCases::VerdictKind =
            VerificationCases::PassIf(measuredMass <= curbMass.limit);
    }

    verification checkMyEV : MassVerification {
        subject car = myEV;
        // Illustrative scale reading for the exercise.
        in measuredMass = 1710 [kg];
    }

    metadata def BudgetedAssembly;
    metadata BudgetedAssembly about myEV::chassis, myEV::battery, myEV::driveUnit;

    concern massBreakdown {
        subject;
        stakeholder reviewer;
        doc /* Which assemblies contribute to the curb mass? */
    }
    viewpoint massBudgetViewpoint { frame massBreakdown; }
    view massBudgetView : StandardViewDefinitions::GeneralView {
        satisfy massBudgetViewpoint;
        expose myEV::**;
        render Views::asTreeDiagram;
    }
}
