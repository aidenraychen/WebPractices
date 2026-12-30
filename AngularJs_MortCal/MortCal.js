
var app = angular.module('AidenMortCal', []);
 
app.controller('MortgageController', function($scope) {
    $scope.Principal;
    $scope.YearlyRate;
    $scope.AmortizationYear;
    $scope.MonthlyPayment = function(principal, rate, term) {
    principal = $scope.Principal;
    rate = $scope.YearlyRate;
    term = $scope.AmortizationYear;
        rate = rate * 0.01;
        term = term * 12;

    var monthlyRate = rate/12;
    var factor = Math.pow(monthlyRate + 1, term);
    var numerator = monthlyRate * factor;
    var denominator = factor - 1;
    var quotient =  numerator/denominator;
    var payment = principal * quotient;
    console.log("Function executed the answer is " + payment.toFixed(2));
    return payment.toFixed(2);
  };
});