using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace GorevTakibiSistemi.DataAccess.Migrations
{
    /// <inheritdoc />
    public partial class GorevTablosuGuncelleme : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "tamamlanma_durumu",
                table: "Gorevler");

            migrationBuilder.RenameColumn(
                name: "Gorev_baslik",
                table: "Gorevler",
                newName: "baslik");

            migrationBuilder.AddColumn<string>(
                name: "Durum",
                table: "Gorevler",
                type: "TEXT",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<DateTime>(
                name: "OlusturmaTarihi",
                table: "Gorevler",
                type: "TEXT",
                nullable: false,
                defaultValue: new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified));

            migrationBuilder.AddColumn<string>(
                name: "Oncelik",
                table: "Gorevler",
                type: "TEXT",
                nullable: false,
                defaultValue: "");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Durum",
                table: "Gorevler");

            migrationBuilder.DropColumn(
                name: "OlusturmaTarihi",
                table: "Gorevler");

            migrationBuilder.DropColumn(
                name: "Oncelik",
                table: "Gorevler");

            migrationBuilder.RenameColumn(
                name: "baslik",
                table: "Gorevler",
                newName: "Gorev_baslik");

            migrationBuilder.AddColumn<bool>(
                name: "tamamlanma_durumu",
                table: "Gorevler",
                type: "INTEGER",
                nullable: false,
                defaultValue: false);
        }
    }
}
